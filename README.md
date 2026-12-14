# LightningPC - Website Bán Linh Kiện & Build PC

Dự án web thương mại điện tử bán PC, Laptop và linh kiện máy tính, tích hợp tính năng tự chọn cấu hình (PC Builder) và trang quản trị (Admin).

## Tính năng chính

- **Trang chủ & Sản phẩm:** Xem danh sách PC, Laptop, linh kiện theo danh mục và xem chi tiết sản phẩm.
- **PC Builder:** Tự chọn từng linh kiện (CPU, Mainboard, RAM, GPU, SSD, PSU, Case...) để lắp ráp cấu hình hoàn chỉnh và tính tổng tiền.
- **Giỏ hàng:** Thêm/xóa sản phẩm, cập nhật số lượng và tính tổng đơn hàng.
- **Xác thực & Phân quyền:** Đăng ký, đăng nhập bằng JWT + bcryptjs; phân quyền `user` và `admin`.
- **Quản trị (Admin):** Thêm, sửa, xóa sản phẩm và linh kiện.
- **Giao diện:** Hỗ trợ Dark/Light mode và responsive trên nhiều kích thước màn hình.

## Công nghệ sử dụng

- **Frontend:** React 19, TypeScript, Vite, React Router, Axios, Context API, CSS.
- **Backend:** Node.js, Express 5, TypeScript, MongoDB (Mongoose), JWT, bcryptjs.
- **Khác:** Docker Compose (chạy MongoDB), Postman (`LightningPC_Postman_Collection.json`).

## Cấu trúc thư mục

```text
├── backend/                # REST API (Express + TypeScript + MongoDB)
│   ├── src/
│   │   ├── config/         # Kết nối database
│   │   ├── controllers/    # Xử lý logic API
│   │   ├── middlewares/    # Xác thực JWT & phân quyền
│   │   ├── models/         # Mongoose schemas (User, Product, Component)
│   │   ├── routes/         # Định tuyến API
│   │   └── seeder.ts       # Script nạp/xóa dữ liệu mẫu
├── frontend/               # Giao diện người dùng (React + TypeScript + Vite)
│   └── src/
│       ├── components/     # Các component dùng chung
│       ├── context/        # Quản lý state (Auth, Cart, Theme...)
│       ├── pages/          # Các trang (Home, Builder, Cart, Admin...)
│       └── services/       # Gọi API bằng Axios
└── docker-compose.yml      # Khởi chạy MongoDB bằng Docker
```

## Hướng dẫn cài đặt và chạy dự án

### 1. Chạy MongoDB (Docker)
```bash
docker-compose up -d
```

### 2. Chạy Backend
```bash
cd backend
npm install
# Tạo file .env (MONGO_URI, JWT_SECRET, PORT=5000)
npm run data:import   # Nạp dữ liệu mẫu vào MongoDB (tùy chọn)
npm run dev
```

### 3. Chạy Frontend
```bash
cd frontend
npm install
npm run dev
```

## Tác giả

- **Hoàng Đức Thiện**
