import { Router } from 'express';
import {
  getAllProducts,
  getPcs,
  getLaptops,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController';
import { protect, authorize } from '../middlewares/authMiddleware';

const router = Router();

// Routes công khai (Khách hàng và User đều xem được)
router.get('/', getAllProducts);
router.get('/pcs', getPcs);
router.get('/laptops', getLaptops);
router.get('/:id', getProductById);

// Routes bảo mật (Chỉ Admin mới có quyền Thêm, Sửa, Xóa)
router.post('/', protect, authorize('admin'), createProduct);
router.put('/:id', protect, authorize('admin'), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);

export default router;
