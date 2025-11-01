# API Documentation

API documentation for Bảo Long Scrap website.

**Base URL**: `https://baolongscrap.vn/api`  
**Version**: 1.0.0  
**Format**: JSON

---

## 📋 Table of Contents

- [Authentication](#authentication)
- [Rate Limiting](#rate-limiting)
- [Endpoints](#endpoints)
  - [Contact Form](#post-apicontact)
  - [Newsletter](#post-apinewsletter)
  - [Quote Request](#post-apiquote)
- [Error Handling](#error-handling)
- [Status Codes](#status-codes)

---

## 🔐 Authentication

Most endpoints are **public** and don't require authentication. Internal endpoints use API keys.

### API Key (Internal Use)

```http
Authorization: Bearer YOUR_API_KEY
```

---

## 🚦 Rate Limiting

All API routes are rate-limited to prevent abuse.

### Limits

| Endpoint          | Requests | Window   |
| ----------------- | -------- | -------- |
| `/api/contact`    | 3        | 1 minute |
| `/api/newsletter` | 5        | 1 minute |
| `/api/quote`      | 3        | 1 minute |
| Other endpoints   | 10       | 1 minute |

### Rate Limit Headers

```http
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 7
X-RateLimit-Reset: 1696612345
```

### Rate Limit Exceeded

```json
{
  "error": "Too Many Requests",
  "message": "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.",
  "retryAfter": 60
}
```

---

## 📬 Endpoints

### POST /api/contact

Submit a contact form inquiry.

#### Request

```http
POST /api/contact
Content-Type: application/json
```

```json
{
  "name": "Nguyễn Văn A",
  "email": "nguyen.vana@example.com",
  "phone": "0987654321",
  "subject": "Yêu cầu báo giá",
  "message": "Tôi cần tư vấn về dịch vụ tiêu hủy tài liệu cho công ty."
}
```

#### Validation Rules

| Field     | Type   | Required | Rules                     |
| --------- | ------ | -------- | ------------------------- |
| `name`    | string | Yes      | 2-100 chars, letters only |
| `email`   | string | Yes      | Valid email format        |
| `phone`   | string | No       | Vietnamese phone format   |
| `subject` | string | Yes      | 5-200 chars               |
| `message` | string | Yes      | 10-2000 chars             |

#### Response (Success)

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "success": true,
  "message": "Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.",
  "data": {
    "id": "abc123",
    "timestamp": "2025-10-06T10:30:00Z"
  }
}
```

#### Response (Validation Error)

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json
```

```json
{
  "success": false,
  "error": "Validation Error",
  "errors": {
    "email": "Email không hợp lệ",
    "message": "Nội dung phải có ít nhất 10 ký tự"
  }
}
```

#### Response (Rate Limited)

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
Retry-After: 60
```

```json
{
  "error": "Too Many Requests",
  "message": "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.",
  "retryAfter": 60
}
```

#### Example (cURL)

```bash
curl -X POST https://baolongscrap.vn/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn A",
    "email": "nguyen.vana@example.com",
    "phone": "0987654321",
    "subject": "Yêu cầu báo giá",
    "message": "Tôi cần tư vấn về dịch vụ tiêu hủy tài liệu."
  }'
```

#### Example (JavaScript)

```javascript
const response = await fetch('https://baolongscrap.vn/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Nguyễn Văn A',
    email: 'nguyen.vana@example.com',
    phone: '0987654321',
    subject: 'Yêu cầu báo giá',
    message: 'Tôi cần tư vấn về dịch vụ tiêu hủy tài liệu.',
  }),
});

const data = await response.json();
```

---

### POST /api/newsletter

Subscribe to newsletter.

#### Request

```http
POST /api/newsletter
Content-Type: application/json
```

```json
{
  "email": "nguyen.vana@example.com"
}
```

#### Response (Success)

```json
{
  "success": true,
  "message": "Đăng ký nhận tin thành công!"
}
```

#### Response (Already Subscribed)

```http
HTTP/1.1 409 Conflict
```

```json
{
  "success": false,
  "error": "Email đã được đăng ký trước đó."
}
```

---

### POST /api/quote

Request a price quote.

#### Request

```json
{
  "name": "Nguyễn Văn A",
  "email": "nguyen.vana@example.com",
  "phone": "0987654321",
  "company": "Công ty ABC",
  "serviceType": "document-destruction",
  "quantity": "500kg",
  "message": "Yêu cầu báo giá tiêu hủy tài liệu"
}
```

#### Service Types

- `document-destruction` - Tiêu hủy tài liệu
- `electronic-waste` - Thu mua phế liệu điện tử
- `metal-scrap` - Thu mua phế liệu kim loại
- `agricultural-waste` - Thu mua phụ phẩm nông nghiệp
- `other` - Khác

#### Response (Success)

```json
{
  "success": true,
  "message": "Yêu cầu báo giá đã được gửi. Chúng tôi sẽ liên hệ trong 24h.",
  "data": {
    "quoteId": "QT-2025-001",
    "estimatedResponse": "2025-10-07T10:30:00Z"
  }
}
```

---

## ⚠️ Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": "Error Type",
  "message": "Human-readable error message",
  "errors": {
    "field": "Field-specific error"
  }
}
```

### Common Error Types

| Error Type            | Description           |
| --------------------- | --------------------- |
| `Validation Error`    | Invalid input data    |
| `Rate Limit Exceeded` | Too many requests     |
| `Server Error`        | Internal server error |
| `Not Found`           | Endpoint not found    |
| `Method Not Allowed`  | Invalid HTTP method   |

---

## 📊 Status Codes

| Code | Status                | Description              |
| ---- | --------------------- | ------------------------ |
| 200  | OK                    | Request successful       |
| 201  | Created               | Resource created         |
| 400  | Bad Request           | Invalid input            |
| 401  | Unauthorized          | Authentication required  |
| 403  | Forbidden             | Insufficient permissions |
| 404  | Not Found             | Endpoint not found       |
| 405  | Method Not Allowed    | Invalid HTTP method      |
| 409  | Conflict              | Resource already exists  |
| 429  | Too Many Requests     | Rate limit exceeded      |
| 500  | Internal Server Error | Server error             |
| 503  | Service Unavailable   | Service temporarily down |

---

## 🔍 Testing

### Postman Collection

Download our [Postman Collection](./postman_collection.json) for easy API testing.

### Test Environment

```
Base URL (Dev): http://localhost:3000/api
Base URL (Prod): https://baolongscrap.vn/api
```

---

## 📞 Support

**API Issues**: api@baolongscrap.vn  
**Documentation**: docs@baolongscrap.vn  
**General**: info@baolongscrap.vn

---

## 📝 Changelog

### Version 1.0.0 (2025-10-06)

- Initial API release
- Contact form endpoint
- Newsletter subscription endpoint
- Quote request endpoint
- Rate limiting implementation

---

**Last Updated**: October 6, 2025
