# 🔧 Fix: "Too Many Requests" Error

## ❌ Vấn đề

Khi mở `/admin/blogs/comments`, gặp lỗi:

```
localhost:3000 cho biết
Lỗi khi tải bình luận: Too Many Requests
```

## 🔍 Nguyên nhân

### 1. **Multiple Realtime Channel Subscriptions**

Mỗi lần `filter` thay đổi (all/pending/approved), useEffect chạy lại và tạo **channel mới** nhưng chưa remove channel cũ → Tích lũy nhiều channels → Rate limit!

```javascript
// ❌ VẤN ĐỀ: Channel tạo mỗi lần filter thay đổi
useEffect(() => {
  const channel = supabase.channel('comments_realtime')...
  return () => supabase.removeChannel(channel);
}, [filter]); // ← Dependency có filter!
```

### 2. **Aggressive Polling**

- Admin layout: Polling mỗi 10 giây
- Comments page: Polling mỗi 10 giây
- Tổng: ~12 requests/phút → Vượt rate limit!

### 3. **Supabase Rate Limits**

- Free tier: Giới hạn số Realtime connections
- API rate limit: Too many requests trong thời gian ngắn

---

## ✅ Giải pháp

### **Fix 1: Tách useEffect cho Realtime**

```javascript
// ✅ ĐÚNG: Fetch lại khi filter thay đổi
useEffect(() => {
  fetchComments();
}, [filter]);

// ✅ ĐÚNG: Setup Realtime CHỈ MỘT LẦN khi mount
useEffect(() => {
  const interval = setInterval(fetchComments, 30000);
  // Realtime setup here (nếu cần)
  return () => clearInterval(interval);
}, []); // ← Empty dependency!
```

### **Fix 2: Tắt Realtime tạm thời**

Do rate limit, tạm thời **TẮT Supabase Realtime** và chỉ dùng **polling**:

**Files updated:**

- `src/app/admin/blogs/comments/page.js`
- `src/app/admin/layout.js`

**Changes:**

- ❌ Removed Realtime channel subscription
- ✅ Keep polling every 30 seconds
- ✅ Keep custom events (comment-approved, etc.)

### **Fix 3: Giảm polling frequency**

```javascript
// Trước: 10 giây
const interval = setInterval(fetchComments, 10000);

// Sau: 30 giây
const interval = setInterval(fetchComments, 30000);
```

**Benefits:**

- Giảm từ 12 requests/phút → 4 requests/phút
- Vẫn đủ real-time cho admin workflow
- Tránh rate limit

---

## 📊 So sánh

| Metric                | Before       | After         |
| --------------------- | ------------ | ------------- |
| **Realtime Channels** | 2-10+ (leak) | 0 (disabled)  |
| **Polling Frequency** | 10s          | 30s           |
| **Requests/min**      | ~12          | ~4            |
| **Rate Limit Risk**   | ❌ High      | ✅ Low        |
| **Update Speed**      | Instant      | 30s max delay |

---

## 🎯 Cách hoạt động bây giờ

### **Comments Page:**

1. Load ban đầu → Fetch comments
2. User đổi filter → Fetch lại ngay
3. Mỗi 30 giây → Auto-refresh
4. ❌ Không dùng Realtime

### **Admin Sidebar Badge:**

1. Load ban đầu → Fetch pending count
2. Mỗi 30 giây → Auto-refresh
3. Listen custom events (comment-approved/rejected/deleted)
4. ❌ Không dùng Realtime

### **User Experience:**

- ✅ Comments vẫn update (30s delay)
- ✅ Badge update ngay khi approve (custom events)
- ✅ Không bị rate limit
- ⚠️ Không instant update (trade-off)

---

## 🚀 Testing

### **Test 1: Load Comments Page**

```
1. Mở /admin/blogs/comments
2. ✅ Comments hiển thị (không còn "Too Many Requests")
3. ✅ Switch giữa các tabs (All/Pending/Approved)
4. ✅ Không có lỗi
```

### **Test 2: Approve Comment**

```
1. Click "Duyệt" button
2. ✅ Comment chuyển sang "Approved" ngay
3. ✅ Badge số giảm NGAY LẬP TỨC (custom event)
4. Wait 30s → List refresh
```

### **Test 3: New Comment**

```
1. Submit comment từ blog page
2. Wait up to 30s
3. ✅ Comment xuất hiện trong admin
4. ✅ Badge số tăng lên
```

---

## 🔮 Future: Enable Realtime Again

Khi upgrade Supabase plan hoặc tối ưu hơn:

```javascript
// Re-enable Realtime trong useEffect
useEffect(() => {
  const channel = supabase
    .channel('admin_comments_realtime', {
      config: {
        broadcast: { self: false }, // Don't send to self
      },
    })
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'blog_comments',
      },
      payload => {
        fetchComments();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, []);
```

**Best practices:**

- Use unique channel names
- Only subscribe once (empty dependency)
- Always cleanup on unmount
- Consider debouncing fetch calls

---

## 📝 Checklist

- [x] Tách useEffect (fetch vs realtime)
- [x] Tắt Realtime để tránh rate limit
- [x] Giảm polling từ 10s → 30s
- [x] Keep custom events cho instant badge update
- [x] Test không còn "Too Many Requests"
- [x] Update documentation

---

## 💡 Key Takeaways

1. **Realtime is powerful** nhưng có cost (connections, rate limits)
2. **Polling** đơn giản và reliable cho admin dashboards
3. **Custom events** kết hợp tốt với polling cho instant feedback
4. **30 seconds** là balance tốt giữa real-time và performance
5. **Always cleanup** subscriptions/intervals trong useEffect

---

## 🎯 Result

✅ **Lỗi "Too Many Requests" đã fix**  
✅ **Admin comments page hoạt động bình thường**  
✅ **Badge update ngay khi approve**  
⏱️ **List update tối đa 30 giây delay**

---

**Status:** ✅ **FIXED**  
**Date:** October 7, 2025  
**Issue:** Rate Limit Error  
**Solution:** Disable Realtime + Reduce Polling + Custom Events
