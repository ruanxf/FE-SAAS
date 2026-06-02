import { Context, Next } from 'koa';
import { verifyToken } from '../config/jwt';

// JWT 认证中间件
export const authMiddleware = async (ctx: Context, next: Next) => {
  const token = ctx.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    ctx.status = 401;
    ctx.body = {
      code: 401,
      message: '请先登录',
      data: null,
    };
    return;
  }

  try {
    const decoded = verifyToken(token);
    ctx.state.user = decoded;
    await next();
  } catch (error) {
    ctx.status = 401;
    ctx.body = {
      code: 401,
      message: 'Token 无效或已过期',
      data: null,
    };
  }
};