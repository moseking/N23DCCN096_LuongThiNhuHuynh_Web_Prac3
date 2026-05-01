# 📝 Fullstack Blog App (NextJS + Express)

## 📌 Giới thiệu

Đây là ứng dụng Fullstack Blog được xây dựng bằng:

- **Frontend:** NextJS (App Router, TypeScript, Tailwind)
- **Backend:** ExpressJS
- **Data:** Lưu trữ bằng file JSON (fs.promises)
- **State Management:** React Query (TanStack Query)

Ứng dụng cho phép quản lý bài viết và bình luận theo mô hình CRUD hoàn chỉnh.

---

## ⚙️ Công nghệ sử dụng

- NextJS 14+
- ExpressJS
- Axios
- React Query (@tanstack/react-query)
- React Hot Toast
- Node.js (fs module)

---

## 🚀 Chức năng chính

### 📝 Bài viết (Posts)

- Xem danh sách bài viết
- Thêm bài viết mới
- Chỉnh sửa bài viết
- Xoá bài viết

### 💬 Bình luận (Comments)

- Thêm bình luận theo từng bài viết
- Hiển thị số lượng bình luận
- Xoá từng bình luận
- Cập nhật realtime (React Query)

---

## 🔄 Data Persistence

- Dữ liệu được lưu trong file `data.json`
- Không bị mất khi restart server
- Sử dụng `fs.promises` để đọc/ghi dữ liệu

---

## 🧠 React Query (Nâng cao)

- Tự động cache dữ liệu
- Sử dụng `useQuery` để fetch
- Sử dụng `useMutation` cho CRUD
- `invalidateQueries` để cập nhật UI realtime

---

## 📁 Cấu trúc dự án

```
fullstack-blog/
├── backend/
│   ├── server.js
│   └── data.json
└── frontend/
    ├── app/
    │   ├── page.tsx
    │   ├── layout.tsx
    │   └── providers.tsx
    └── lib/
        └── api.ts
```

---

## ▶️ Cách chạy project

### 1. Backend

```bash
cd backend
node server.js
```

👉 Server chạy tại: http://localhost:5000

---

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

👉 Mở: http://localhost:3000

---

## 🧪 Kiểm tra chức năng

- Thêm bài viết → xuất hiện ngay
- Xoá bài viết → cập nhật ngay
- Thêm bình luận → hiển thị ngay
- Xoá bình luận → không cần reload
- Không có lỗi CORS

---

## 🎯 Kết luận

Ứng dụng đã hoàn thành:

- Full CRUD (Posts + Comments)
- Kết nối Frontend ↔ Backend
- Lưu trữ dữ liệu bền vững (JSON)
- Sử dụng React Query để quản lý state hiệu quả

---

## 👨‍💻 Tác giả

- Sinh viên: Lương Thị Như Huỳnh
- Môn học: Lập trình Web
- Lab: Lab 3 - Fullstack Integration

## 📸 Demo

- Lỗi CORS
  ![CORS Error](./frontend/public/cors-error.png)
