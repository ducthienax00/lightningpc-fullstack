import { Router } from 'express';
import { register, login, getMe, getAllUsers } from '../controllers/authController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

// Routes công khai
router.post('/register', register);
router.post('/login', login);

// Routes yêu cầu đăng nhập (cần Token)
router.get('/me', protect, getMe);

// Route yêu cầu quyền Admin
router.get('/users', protect, authorize('admin'), getAllUsers);

export default router;
