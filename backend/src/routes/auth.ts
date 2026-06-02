import Router from '@koa/router';
import { register, login, getCurrentUser } from '../controllers/userController';
import { authMiddleware } from '../middlewares/auth';

const router = new Router({ prefix: '/api/auth' });

// 公开路由
router.post('/register', register);
router.post('/login', login);

// 需要认证的路由
router.get('/me', authMiddleware, getCurrentUser);

export default router;