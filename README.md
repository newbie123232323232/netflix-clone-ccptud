# Netflix clone (MERN)

Client xem phim + admin CMS (user, movie, list). API Express + MongoDB; admin upload ảnh/video lên **Firebase Storage**.

---

## Yêu cầu

- **Node.js** + **npm**
- **MongoDB** chạy local (hoặc Atlas)
- Tài khoản **Firebase** (Storage). Nhiều project cần gói **Blaze** (thẻ thanh toán) dù dùng trong hạn mức miễn phí — xem [Firebase Pricing](https://firebase.google.com/pricing).

---

## Cài đặt

Tại thư mục gốc project:

```sh
npm install
cd client && npm install && cd ..
cd admin && npm install && cd ..
```

---

## Biến môi trường

### Gốc project — `.env`

| Biến | Mô tả |
|------|--------|
| `MONGO_URL` | Chuỗi kết nối MongoDB. Trên Windows nên dùng **`127.0.0.1`** thay vì `localhost` để tránh lỗi IPv6 (`ECONNREFUSED ::1`). Ví dụ: `mongodb://127.0.0.1:27017/netflix` |
| `SECRET_KEY` | Chuỗi bí mật cho JWT và mã hóa mật khẩu (CryptoJS). **Không đổi** sau khi đã có user trong DB, nếu không login sẽ sai. |
| `PORT` | Cổng API (mặc định `5000`). |

### Admin — `admin/.env`

| Biến | Mô tả |
|------|--------|
| `REACT_APP_FIREBASE_API_KEY` | Web API Key trong Firebase Console → Project settings → Your apps. |

**Firebase Storage → Rules:** cần cho phép `read` (client xem video/ảnh) và `write` (admin upload). Ví dụ dev (không dùng production):

```text
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

---

## Chạy local

Mặc định: API **5000**, client **3000**. Admin nên chạy **3001** vì CRA không thể dùng chung 3000 với client.

### Terminal 1 — API

```sh
cd /đường-dẫn/tới/netflix
npm run server
```

*(Đúng là `npm run server` = `nodemon index.js`. **Không** dùng `nodemon start`.)*

### Terminal 2 — Client (Netflix)

```sh
cd client
npm start
```

→ `http://localhost:3000`

### Terminal 3 — Admin

Trên **Node 17+**, CRA 4 của admin cần OpenSSL legacy:

**Windows (PowerShell):**

```powershell
cd admin
$env:PORT = "3001"
$env:NODE_OPTIONS = "--openssl-legacy-provider"
npm start
```

**macOS / Linux:**

```sh
cd admin
export PORT=3001
export NODE_OPTIONS=--openssl-legacy-provider
npm start
```

→ `http://localhost:3001`

`admin/package.json` đã `proxy` tới `http://localhost:5000/` — API phải chạy trước hoặc cùng lúc.

### Gộp API + client (không gồm admin)

```sh
npm run develop
```

---

## Tài khoản admin

- Đăng ký user qua client (`/register`) hoặc API.
- Trong MongoDB, document user cần **`isAdmin: true`** (Compass / `mongosh`). **Không** sửa field `password` tay.
- Đăng nhập admin tại `http://localhost:3001/login` bằng **cùng email/password** đã đăng ký.

---

## Thêm phim / list

- Sidebar **Movies** = danh sách phim; **Lists** = danh sách carousel.
- **Thêm phim mới:** mở trực tiếp **`http://localhost:3001/newproduct`** (form upload + tạo movie).
- Sau khi có movie, tạo **list** và gán nội dung — client home mới có hàng và featured đầy đủ.

---


