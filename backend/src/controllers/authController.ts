import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import { AuthRequest } from '../middlewares/authMiddleware';

// Hàm tiện ích tạo mã JWT Token
const signToken = (id: string, role: string): string => {
  const secret = process.env.JWT_SECRET || 'lightningpc_super_secret_jwt_key_2026_hoangducthien';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id, role }, secret, { expiresIn: expiresIn as any });
};

// 1. ĐĂNG KÝ TÀI KHOẢN MỚI (POST /api/auth/register)
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ họ tên, email và mật khẩu!'
      });
      return;
    }

    // Kiểm tra xem email đã có người dùng chưa
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: 'Địa chỉ email này đã được đăng ký tài khoản!'
      });
      return;
    }

    // Tạo người dùng mới (nếu truyền role là admin thì tạo admin, mặc định là user)
    const newUser = await User.create({
      name,
      email,
      password,
      role: role === 'admin' ? 'admin' : 'user'
    });

    const token = signToken((newUser._id as any).toString(), newUser.role);

    res.status(201).json({
      success: true,
      message: 'Đăng ký tài khoản thành công!',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi hệ thống khi đăng ký tài khoản'
    });
  }
};

// 2. ĐĂNG NHẬP (POST /api/auth/login)
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp cả email và mật khẩu!'
      });
      return;
    }

    // Tìm user theo email (cần select password vì mặc định password bị ẩn)
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không chính xác!'
      });
      return;
    }

    const token = signToken((user._id as any).toString(), user.role);

    res.json({
      success: true,
      message: 'Đăng nhập thành công!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi hệ thống khi đăng nhập'
    });
  }
};

// 3. LẤY THÔNG TIN TÀI KHOẢN ĐANG ĐĂNG NHẬP (GET /api/auth/me)
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. DANH SÁCH TẤT CẢ NGƯỜI DÙNG - DÀNH CHO ADMIN (GET /api/auth/users)
export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      total: users.length,
      data: users
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
