import { Context, Next } from 'koa';

// 统一错误处理中间件
export const errorHandler = async (ctx: Context, next: Next) => {
  try {
    await next();
  } catch (err: any) {
    ctx.status = err.status || 500;
    ctx.body = {
      code: err.status || 500,
      message: err.message || '服务器内部错误',
      data: null,
    };
    console.error('错误:', err);
  }
};