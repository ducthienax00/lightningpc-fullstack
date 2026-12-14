import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

// Mở rộng kiểu Request của Express để chứa trường `user` đã xác thực
export interface AuthRequest extends Request {
  user?: IUser;
}

interface JwtPayload {
  id: string;
  role: string;
}

// 1. Middleware bảo vệ Route (Bắt buộc phải có JWT Token)
export const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  let token: string | undefined;

  // Lấy token từ header "Authorization: Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401).json({
      success: false,
      message: 'Bạn chưa đăng nhập! Vui lòng gửi kèm mã Token xác thực.'
    });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || 'lightningpc_super_secret_jwt_key_2026_hoangducthien';
    const decoded = jwt.verify(token, secret) as JwtPayload;

    // Tìm kiếm người dùng trong cơ sở dữ liệu dựa trên ID giải mã từ token
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      res.status(401).json({
        success: false,
        message: 'Tài khoản thuộc về mã Token này không còn tồn tại!'
      });
      return;
    }

    // Gán thông tin user vào request để các controller tiếp theo sử dụng
    req.user = currentUser;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Mã Token không hợp lệ hoặc đã hết hạn!'
    });
  }
};

// 2. Middleware phân quyền (Chỉ cho phép các Role được chỉ định, ví dụ: 'admin')
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `Quyền truy cập bị từ chối! Quyền của bạn (${req.user?.role || 'Khách'}) không thể thực hiện thao tác này.`
      });
      return;
    }
    next();
  };
};
