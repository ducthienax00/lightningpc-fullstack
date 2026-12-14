import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

// Nạp biến môi trường từ .env
dotenv.config();

// Nạp Middlewares tự tạo
import logger from './middlewares/logger';
import errorHandler from './middlewares/errorHandler';

// Nạp các Routes
import authRoutes from './routes/authRoutes';
import productRoutes from './routes/productRoutes';
import builderRoutes from './routes/builderRoutes';

// Kết nối cơ sở dữ liệu MongoDB chạy trong Docker
connectDB();

const app = express();

// === 1. MIDDLEWARES CƠ BẢN ===
// CLIENT_URL: danh sách domain frontend được phép gọi API (cách nhau bởi dấu phẩy).
// Nếu không cấu hình (môi trường dev) thì cho phép mọi origin.
const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors(allowedOrigins.length > 0 ? { origin: allowedOrigins } : undefined)); // Cho phép Frontend gọi API
app.use(express.json()); // Đọc dữ liệu JSON gửi lên
app.use(logger); // Ghi log mọi request đến console

// === 2. GẮN ĐỊNH TUYẾN (MOUNT ROUTES) ===
app.use('/api/auth', authRoutes); // Xác thực: Đăng ký, Đăng nhập, Phân quyền JWT
app.use('/api/products', productRoutes); // Quản lý PC & Laptop
app.use('/api/builder', builderRoutes); // Quản lý Linh kiện PC Builder

// API kiểm tra server
app.get('/api/test', (req: Request, res: Response) => {
  res.json({
    msg: '🚀 LightningPC Backend (TypeScript + Docker + MongoDB) hoạt động mượt mà!',
    timestamp: new Date()
  });
});

// === 3. XỬ LÝ LỖI TẬP TRUNG ===
app.use(errorHandler);

// === 4. KHỞI ĐỘNG SERVER ===
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 LightningPC Backend (TypeScript) đang chạy mượt mà tại http://localhost:${PORT}`);
});

export default app;
