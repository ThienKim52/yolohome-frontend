# 📄 YOLOHome - API Documentation

---

## 1. User APIs

**Base path:** `/api/users`

---

### 1.1 Đăng ký tài khoản (Sign Up)

```
POST /api/users/signup
```

**Request Body:**

| Field      | Type     | Required | Mô tả                |
|------------|----------|----------|-----------------------|
| `username` | `string` | ✅ Yes   | Tên đăng nhập (unique)|
| `password` | `string` | ✅ Yes   | Mật khẩu             |
| `fullName` | `string` | ❌ No    | Họ và tên             |

**Request Example:**

```json
{
  "username": "nguyenvana",
  "password": "123456",
  "fullName": "Nguyễn Văn A"
}
```

**Response - Thành công (201):**

```json
{
  "message": "Đăng ký tài khoản thành công!",
  "data": {
    "_id": "664abc...",
    "username": "nguyenvana",
    "password": "123456",
    "fullName": "Nguyễn Văn A",
    "createdAt": "2026-03-26T14:00:00.000Z",
    "__v": 0
  }
}
```

**Response - Lỗi:**

| Status | Điều kiện                   | Body                                               |
|--------|-----------------------------|------------------------------------------------------|
| `400`  | Username đã tồn tại        | `{ "message": "Tên đăng nhập đã tồn tại!" }`        |
| `500`  | Lỗi server                 | `{ "message": "Lỗi server", "error": "..." }`       |

---

### 1.2 Đăng nhập (Login)

```
POST /api/users/login
```

**Request Body:**

| Field      | Type     | Required | Mô tả         |
|------------|----------|----------|----------------|
| `username` | `string` | ✅ Yes   | Tên đăng nhập  |
| `password` | `string` | ✅ Yes   | Mật khẩu      |

**Request Example:**

```json
{
  "username": "nguyenvana",
  "password": "123456"
}
```

**Response - Thành công (200):**

```json
{
  "message": "Đăng nhập thành công!",
  "data": {
    "username": "nguyenvana",
    "fullName": "Nguyễn Văn A"
  }
}
```

> ⚠️ **Lưu ý:** API login chỉ trả về `username` và `fullName`, **không trả về password hay _id**.

**Response - Lỗi:**

| Status | Điều kiện                  | Body                                                    |
|--------|----------------------------|-----------------------------------------------------------|
| `404`  | Tài khoản không tồn tại    | `{ "message": "Tài khoản không tồn tại!" }`              |
| `401`  | Sai mật khẩu               | `{ "message": "Sai mật khẩu!" }`                         |
| `500`  | Lỗi server                 | `{ "message": "Lỗi khi đăng nhập", "error": "..." }`     |

---

## 2. Device APIs

**Base path:** `/api/devices`

---

### 2.1 Lấy danh sách tất cả thiết bị

```
GET /api/devices
```

**Request:** Không cần body hay params.

**Response - Thành công (200):**

```json
[
  {
    "_id": "664def...",
    "deviceName": "Fan",
    "status": "OFF",
    "value": 0,
    "lastUpdated": "2026-03-26T14:00:00.000Z",
    "__v": 0
  },
  {
    "_id": "664def...",
    "deviceName": "Light",
    "status": "ON",
    "value": 75,
    "lastUpdated": "2026-03-26T14:05:00.000Z",
    "__v": 0
  },
  {
    "_id": "664def...",
    "deviceName": "Servo",
    "status": "ON",
    "value": 90,
    "lastUpdated": "2026-03-26T14:10:00.000Z",
    "__v": 0
  }
]
```

**Response - Lỗi:**

| Status | Điều kiện | Body                                                                  |
|--------|-----------|------------------------------------------------------------------------|
| `500`  | Lỗi server| `{ "message": "Lỗi khi lấy danh sách thiết bị", "error": "..." }`     |

---

### 2.2 Điều khiển thiết bị

```
POST /api/devices/control
```

**Request Body:**

| Field        | Type     | Required | Mô tả                                                       |
|--------------|----------|----------|---------------------------------------------------------------|
| `deviceName` | `string` | ✅ Yes   | Tên thiết bị, chỉ nhận: `"Fan"`, `"Light"`, `"Servo"`        |
| `status`     | `string` | ✅ Yes   | Trạng thái, chỉ nhận: `"ON"` hoặc `"OFF"`                    |
| `value`      | `number` | ❌ No    | Giá trị (0–180). Mặc định = `0` nếu không truyền             |

> **Ghi chú về `value`:**
> - **Light:** Độ sáng (0–100)
> - **Servo:** Góc quay (0–180)
> - **Fan:** Có thể dùng để set tốc độ hoặc bỏ qua

**Request Examples:**

Bật đèn với độ sáng 75%:
```json
{
  "deviceName": "Light",
  "status": "ON",
  "value": 75
}
```

Tắt quạt:
```json
{
  "deviceName": "Fan",
  "status": "OFF"
}
```

Điều khiển Servo quay 90°:
```json
{
  "deviceName": "Servo",
  "status": "ON",
  "value": 90
}
```

**Response - Thành công (200):**

```json
{
  "message": "Đã cập nhật Light thành ON",
  "data": {
    "_id": "664def...",
    "deviceName": "Light",
    "status": "ON",
    "value": 75,
    "lastUpdated": "2026-03-26T14:15:00.000Z",
    "__v": 0
  }
}
```

> ℹ️ Nếu `deviceName` chưa tồn tại trong DB, API sẽ **tự động tạo mới** (upsert).

**Response - Lỗi:**

| Status | Điều kiện | Body                                                                |
|--------|-----------|----------------------------------------------------------------------|
| `500`  | Lỗi server| `{ "message": "Lỗi khi điều khiển thiết bị", "error": "..." }`      |

---

## 3. Data Models

### 3.1 User Schema

| Field       | Type     | Constraints            | Default    |
|-------------|----------|------------------------|------------|
| `username`  | `String` | required, unique       | —          |
| `password`  | `String` | required               | —          |
| `fullName`  | `String` | optional               | —          |
| `createdAt` | `Date`   | auto-generated         | `Date.now` |

---

### 3.2 Device Schema

| Field         | Type     | Constraints                          | Default    |
|---------------|----------|--------------------------------------|------------|
| `deviceName`  | `String` | required, enum: `Fan`, `Light`, `Servo` | —       |
| `status`      | `String` | enum: `ON`, `OFF`                    | `"OFF"`    |
| `value`       | `Number` | optional                             | `0`        |
| `lastUpdated` | `Date`   | auto-generated                       | `Date.now` |

---

## 📌 Tổng hợp nhanh cho FE

| Mục đích                  | Method | Endpoint                | Auth |
|---------------------------|--------|-------------------------|------|
| Đăng ký                   | POST   | `/api/users/signup`     | ❌   |
| Đăng nhập                 | POST   | `/api/users/login`      | ❌   |
| Xem tất cả thiết bị       | GET    | `/api/devices`          | ❌   |
| Điều khiển thiết bị       | POST   | `/api/devices/control`  | ❌   |

> ⚠️ Hiện tại chưa có middleware xác thực (JWT/Session). Tất cả API đều public.
