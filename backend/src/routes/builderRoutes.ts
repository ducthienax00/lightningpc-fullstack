import { Router } from 'express';
import { getAllComponents, getComponentsByType } from '../controllers/builderController';

const router = Router();

// Routes công khai cho công cụ PC Builder
router.get('/components', getAllComponents);
router.get('/components/:type', getComponentsByType);

export default router;
