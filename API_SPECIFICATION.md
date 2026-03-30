# 📋 BACKEND API SPECIFICATION
# EduDoc - Thư Viện Tài Liệu Thông Minh

**Version**: 1.0.0  
**Base URL**: `http://api.edudoc.local/v1` (hoặc `localhost:3001/api/v1`)  
**Content-Type**: `application/json`

---

## 🔐 Authentication

### Header yêu cầu

```
Authorization: Bearer {token}
Content-Type: application/json
```

### Response: Login Success

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": {
      "id": "user_1",
      "email": "student@example.com",
      "name": "Sinh Viên Ưu Tú",
      "avatar": "https://...",
      "role": "student"
    }
  }
}
```

---

## 📚 ENDPOINTS

### 1️⃣ **AUTHENTICATION**

#### POST `/auth/login`

Đăng nhập người dùng

**Request Body:**

```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": { ... }
  }
}
```

---

#### POST `/auth/register`

Đăng ký tài khoản mới

**Request Body:**

```json
{
  "email": "newstudent@example.com",
  "password": "password123",
  "name": "Tên học sinh",
  "school": "Đại học ABC",
  "level": "THPT"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "Đăng ký thành công",
  "data": {
    "token": "eyJhbGc...",
    "user": { ... }
  }
}
```

---

#### POST `/auth/logout`

Đăng xuất

**Response (200):**

```json
{
  "success": true,
  "message": "Đăng xuất thành công"
}
```

---

#### POST `/auth/refresh-token`

Làm mới token

**Request Body:**

```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc..."
  }
}
```

---

### 2️⃣ **DOCUMENTS**

#### GET `/documents`

Lấy danh sách tài liệu (có phân trang + filter)

**Query Params:**

```
?page=1&limit=20&fileType=pdf&level=THPT&subject=LT&search=keyword
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "doc_1",
        "title": "Giải thuật cấu trúc dữ liệu",
        "type": "pdf",
        "fileUrl": "https://...",
        "thumbnail": "https://...",
        "author": {
          "id": "user_2",
          "name": "Giáo viên ABC",
          "avatar": "https://..."
        },
        "school": "Đại học XYZ",
        "level": "THPT",
        "subject": "LT",
        "category": "Lập trình",
        "summary": "Tài liệu về giải thuật...",
        "views": 1200,
        "downloads": 450,
        "rating": 4.5,
        "uploadedAt": "2026-03-01T10:00:00Z",
        "comments": [
          {
            "id": "comment_1",
            "author": { ... },
            "content": "Tài liệu rất hay!",
            "createdAt": "2026-03-05T15:30:00Z"
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

---

#### GET `/documents/:id`

Lấy chi tiết một tài liệu

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "doc_1",
    "title": "...",
    "type": "pdf",
    ... (full document object)
  }
}
```

---

#### POST `/documents`

Tải lên tài liệu mới

**Request:**

```
Content-Type: multipart/form-data

Form Fields:
- title: "Tên tài liệu"
- description: "Mô tả..."
- level: "THPT"
- subject: "LT"
- category: "Lập trình"
- file: (binary)
```

**Response (201):**

```json
{
  "success": true,
  "message": "Tải lên thành công",
  "data": {
    "id": "doc_new_1",
    "title": "...",
    ... (document data)
  }
}
```

---

#### DELETE `/documents/:id`

Xóa tài liệu

**Response (200):**

```json
{
  "success": true,
  "message": "Xóa tài liệu thành công"
}
```

---

#### POST `/documents/:id/download`

Tải về tài liệu

**Response:**

```
Content-Disposition: attachment; filename="document.pdf"
(binary file content)
```

---

#### POST `/documents/:id/rate`

Đánh giá tài liệu

**Request Body:**

```json
{
  "rating": 5,
  "comment": "Tài liệu thực sự rất hữu ích!"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Đánh giá thành công"
}
```

---

### 3️⃣ **COMMENTS**

#### POST `/documents/:id/comments`

Bình luận về tài liệu

**Request Body:**

```json
{
  "content": "Tài liệu rất hay, có phần bài tập không?"
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "comment_1",
    "author": { ... },
    "content": "...",
    "createdAt": "2026-03-29T10:00:00Z"
  }
}
```

---

#### DELETE `/documents/:id/comments/:commentId`

Xóa bình luận

**Response (200):**

```json
{
  "success": true,
  "message": "Xóa bình luận thành công"
}
```

---

### 4️⃣ **NOTIFICATIONS**

#### GET `/notifications`

Lấy danh sách thông báo

**Query Params:**

```
?page=1&limit=10&unreadOnly=false
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "notif_1",
        "type": "comment",
        "user": {
          "id": "user_2",
          "name": "Hoàng Anh",
          "avatar": "https://..."
        },
        "document": {
          "id": "doc_1",
          "title": "Giải thuật cấu trúc dữ liệu"
        },
        "content": "đã bình luận về file của bạn",
        "isRead": false,
        "createdAt": "2026-03-29T10:05:00Z"
      }
    ],
    "unreadCount": 3
  }
}
```

---

#### PUT `/notifications/:id/read`

Đánh dấu thông báo đã đọc

**Response (200):**

```json
{
  "success": true,
  "message": "Đánh dấu thành công"
}
```

---

#### PUT `/notifications/mark-all-read`

Đánh dấu tất cả thông báo đã đọc

**Response (200):**

```json
{
  "success": true,
  "message": "Đánh dấu tất cả thành công"
}
```

---

### 5️⃣ **USERS / FOLLOW SYSTEM**

#### GET `/users/:id`

Lấy thông tin user

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "user_1",
    "name": "Sinh Viên Ưu Tú",
    "email": "student@example.com",
    "avatar": "https://...",
    "school": "Đại học ABC",
    "bio": "Yêu thích lập trình",
    "documentsCount": 15,
    "followersCount": 120,
    "followingCount": 45,
    "joinedAt": "2025-01-15T00:00:00Z"
  }
}
```

---

#### POST `/users/:id/follow`

Theo dõi user

**Response (200):**

```json
{
  "success": true,
  "message": "Đang theo dõi thành công"
}
```

---

#### DELETE `/users/:id/follow`

Bỏ theo dõi user

**Response (200):**

```json
{
  "success": true,
  "message": "Bỏ theo dõi thành công"
}
```

---

#### GET `/users/:id/documents`

Lấy tài liệu của user

**Response (200):**

```json
{
  "success": true,
  "data": {
    "documents": [ ... ],
    "pagination": { ... }
  }
}
```

---

### 6️⃣ **SEARCH**

#### GET `/search`

Tìm kiếm tài liệu (nâng cao)

**Query Params:**

```
?q=keyword&type=pdf&level=THPT&subject=LT&sortBy=views&order=desc
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "results": [ ... ],
    "facets": {
      "types": [
        { "name": "PDF", "count": 50 },
        { "name": "Word", "count": 30 }
      ],
      "levels": [ ... ],
      "subjects": [ ... ]
    }
  }
}
```

---

## 🤖 **CHATBOT API (Optional - External AI Service)**

### POST `/chat/message`

Gửi tin nhắn tới AI chatbot

**Request Body:**

```json
{
  "message": "Làm sao để upload tài liệu?"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "response": "Để upload tài liệu, bạn hãy...",
    "relatedDocuments": [
      { "id": "doc_1", "title": "Hướng dẫn upload", "url": "..." }
    ]
  }
}
```

---

## ⚠️ **Error Handling**

### Response Error (400, 401, 404, 500)

```json
{
  "success": false,
  "error": {
    "code": "INVALID_FILE_TYPE",
    "message": "Loại file không hợp lệ. Hỗ trợ: PDF, Word, PPT",
    "details": {
      "allowedTypes": ["pdf", "docx", "pptx"]
    }
  }
}
```

---

## 📊 **MODELS (Database Schema)**

### User

```typescript
{
  id: string
  email: string
  password: string (hashed)
  name: string
  avatar: string
  school: string
  level: string
  bio: string
  role: "student" | "teacher" | "admin"
  isVerified: boolean
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Document

```typescript
{
  id: string
  title: string
  description: string
  type: "pdf" | "word" | "slide"
  fileUrl: string
  thumbnail: string
  authorId: string (references User)
  school: string
  level: string
  subject: string
  category: string
  views: number
  downloads: number
  rating: number (0-5)
  uploadedAt: timestamp
  updatedAt: timestamp
}
```

### Comment

```typescript
{
  id: string
  documentId: string (references Document)
  authorId: string (references User)
  content: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Notification

```typescript
{
  id: string
  userId: string (references User)
  type: "comment" | "follow" | "upload" | "rating"
  relatedUserId?: string
  relatedDocumentId?: string
  content: string
  isRead: boolean
  createdAt: timestamp
}
```

### Follow

```typescript
{
  followerId: string (references User)
  followingId: string (references User)
  createdAt: timestamp
}
```

---

## 🔄 **REAL-TIME (WebSocket - Optional)**

### Events

```
connect → 'user_online'
disconnect → 'user_offline'
new_comment → 'new_notification'
new_follow → 'new_notification'
```

---

## 📝 **Status Codes**

| Code | Meaning |
|------|---------|
| **200** | OK - Thành công |
| **201** | Created - Tạo mới thành công |
| **204** | No Content - Xóa thành công |
| **400** | Bad Request - Dữ liệu không hợp lệ |
| **401** | Unauthorized - Chưa đăng nhập |
| **403** | Forbidden - Không có quyền |
| **404** | Not Found - Không tìm thấy |
| **409** | Conflict - Email đã tồn tại |
| **500** | Server Error - Lỗi máy chủ |

---

## 🚀 **Environment Variables**

```env
NODE_ENV=development
PORT=3001
DATABASE_URL=mongodb://localhost/edudoc
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=50MB
ALLOWED_EXTENSIONS=pdf,docx,pptx
CORS_ORIGIN=http://localhost:5173
```

---

Xong! ✅ API spec hoàn chỉnh với tất cả endpoints cần thiết.
