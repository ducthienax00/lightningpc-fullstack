import { Router } from 'express';
import {
  getAllComponents,
  getComponentsByType,
  validateBuild,
  getStoreConfig,
  getSavedBuilds,
  createSavedBuild,
  deleteSavedBuild
} from '../controllers/builderController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

// Routes công khai cho công cụ PC Builder & cấu hình cửa hàng
router.get('/config', getStoreConfig);
router.post('/validate', validateBuild);
router.get('/components', getAllComponents);
router.get('/components/:type', getComponentsByType);

// Routes lưu/xem cấu hình PC theo tài khoản (yêu cầu đăng nhập)
router.get('/builds', protect, getSavedBuilds);
router.post('/builds', protect, createSavedBuild);
router.delete('/builds/:id', protect, deleteSavedBuild);

export default router;
