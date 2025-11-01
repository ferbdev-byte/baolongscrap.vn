# 📁 Project Organization Guide

## 🎯 Cấu trúc đã được tổ chức lại (Nov 2025)

Dự án đã được sắp xếp lại để dễ quản lý và maintain hơn.

## 📂 Cấu trúc mới

```
baolongscrap.vn/
├── 📁 config/                   # ✨ NEW: All config files
│   ├── tailwind.config.js
│   ├── contentlayer.config.js
│   ├── next-sitemap.config.js
│   ├── postcss.config.js
│   ├── jest.config.js
│   └── commitlint.config.js
│
├── 📁 docs/                     # ✨ NEW: All documentation
│   ├── project/                # Project docs
│   │   ├── ACTION_PLAN.md
│   │   ├── IMPLEMENTATION.md
│   │   ├── PROJECT_STRUCTURE.md
│   │   └── CONTRIBUTING.md
│   └── guides/                 # Integration guides
│       ├── API.md
│       └── TAWKTO_INTEGRATION_GUIDE.md
│
├── 📁 src/
│   ├── app/
│   │   ├── _archived/          # ✨ NEW: Archived pages
│   │   │   └── ecolong/        # EcoLong (disabled)
│   │   ├── (about)/
│   │   ├── blog/
│   │   ├── lien-he/
│   │   └── page.js
│   ├── components/
│   │   ├── sections/           # Main sections
│   │   │   ├── ModernHeroSection.js
│   │   │   ├── AboutSection.js
│   │   │   ├── ModernContactSection.js
│   │   │   └── ModernFooter.js
│   │   └── ...
│   ├── lib/
│   ├── hooks/
│   ├── styles/
│   └── utils/
│
├── 📁 content/                  # Blog posts (36 articles)
├── 📁 public/                   # Static assets
├── 📁 scripts/
├── 📁 supabase/
│
├── 📄 next.config.js
├── 📄 package.json
└── 📄 README.md
```

## 🔄 Thay đổi chính

### 1. Config Files (Partial Move)

**Trước:** 6+ config files rải rác ở root

**Sau:** Một số config được tổ chức lại

- **Giữ ở root** (ES6 modules): `contentlayer.config.js`, `tailwind.config.js`, `postcss.config.js`, `next-sitemap.config.js`
- **Move vào config/** (CommonJS): `jest.config.js`, `commitlint.config.js`
- Lý do: Next.js yêu cầu một số config phải ở root với ES6 imports

### 2. Documentation → `docs/`

**Trước:** 8 markdown files ở root

```
ACTION_PLAN.md
IMPLEMENTATION.md
PROJECT_STRUCTURE.md
CONTRIBUTING.md
API.md
TAWKTO_INTEGRATION_GUIDE.md
CHANGELOG.md
README.md
```

**Sau:** Tổ chức thành 2 nhóm

- `docs/project/` - Project documentation
- `docs/guides/` - Integration guides

### 3. Archived Pages → `src/app/_archived/`

**EcoLong page** đã được move vào `_archived/`

- Không hiển thị trên website
- Giữ lại code để dễ khôi phục
- Không bị compiled trong production

## 📊 Thống kê

### Trước khi tổ chức

```
Root directory: 23 config files
Documentation: 8 files scattered
Archived pages: mixed with active pages
```

### Sau khi tổ chức

```
Root directory: Clean (chỉ essential files)
config/: 6 files organized
docs/: 6 files in 2 categories
_archived/: 1 disabled project
```

## ✅ Lợi ích

1. **Dễ tìm kiếm**
   - Config files tập trung ở 1 nơi
   - Documentation được phân loại rõ ràng

2. **Dễ maintain**
   - Biết chính xác nơi cần sửa
   - Archived pages tách biệt

3. **Backward compatible**
   - Root files redirect đến config/
   - Build scripts vẫn hoạt động bình thường

4. **Clean root directory**
   - Chỉ giữ essential files
   - Dễ nhìn overview project

## 🔧 Khôi phục EcoLong

Nếu cần kích hoạt lại EcoLong:

```bash
cd src/app
mv _archived/ecolong ./
npm run build
```

## 📝 Note cho developers

- Khi thêm config mới → Đặt vào `config/`
- Khi viết docs → Đặt vào `docs/project/` hoặc `docs/guides/`
- Khi disable page → Move vào `_archived/`

---

**Organized on:** November 1, 2025
**By:** Development Team
