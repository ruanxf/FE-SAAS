import Router from '@koa/router';
import {
  getCarList,
  getCarDetail,
  createCar as createCar,
  updateCar as updateCar,
  deleteCar as deleteCar,
} from '../controllers/carController';
import { authMiddleware } from '../middlewares/auth';

const router = new Router({ prefix: '/api/cars' });

// 公开路由
router.get('/', getCarList);
router.get('/:id', getCarDetail);

// 需要认证的路由
router.post('/', authMiddleware, createCar);
router.put('/:id', authMiddleware, updateCar);
router.delete('/:id', authMiddleware, deleteCar);

export default router;