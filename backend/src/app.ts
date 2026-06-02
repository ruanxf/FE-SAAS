import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import Router from '@koa/router';
import { testConnection } from './config/database';
import { errorHandler } from './middlewares/errorHandler';
import authRoutes from './routes/auth';
import carRoutes from './routes/cars';

const app = new Koa();
const router = new Router();

// 端口
const PORT = process.env.PORT || 3000;

// 中间件
app.use(errorHandler);
app.use(cors());
app.use(bodyParser());

// 测试路由
router.get('/', async (ctx) => {
  ctx.body = {
    code: 200,
    message: '汽车后台管理系统 API',
    data: null,
  };
});

// 健康检查
router.get('/health', async (ctx) => {
  ctx.body = {
    code: 200,
    message: '服务正常',
    data: null,
  };
});

// 注册路由
app.use(router.routes());
app.use(router.allowedMethods());

// 注册业务路由
app.use(authRoutes.routes());
app.use(authRoutes.allowedMethods());
app.use(carRoutes.routes());
app.use(carRoutes.allowedMethods());

// 启动服务
const start = async () => {
  try {
    // 测试数据库连接
    await testConnection();

    app.listen(PORT, () => {
      console.log(`🚀 服务运行在 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('启动失败:', error);
    process.exit(1);
  }
};

start();