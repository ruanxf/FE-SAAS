import { Context } from 'koa';
import bcrypt from 'bcryptjs';
import { findByUsername, createUser, findById } from '../models/user';
import { generateToken } from '../config/jwt';

// 用户注册
export const register = async (ctx: Context) => {
  const { username, password, email, phone } = ctx.request.body as any;

  if (!username || !password) {
    ctx.status = 400;
    ctx.body = { code: 400, message: '用户名和密码不能为空', data: null };
    return;
  }

  // 检查用户名是否已存在
  const existUser = await findByUsername(username);
  if (existUser) {
    ctx.status = 400;
    ctx.body = { code: 400, message: '用户名已存在', data: null };
    return;
  }

  // 加密密码
  const hashedPassword = await bcrypt.hash(password, 10);

  // 创建用户
  const userId = await createUser({
    username,
    password: hashedPassword,
    email,
    phone,
  });

  ctx.status = 201;
  ctx.body = {
    code: 201,
    message: '注册成功',
    data: { id: userId, username },
  };
};

// 用户登录
export const login = async (ctx: Context) => {
  const { username, password } = ctx.request.body as any;

  if (!username || !password) {
    ctx.status = 400;
    ctx.body = { code: 400, message: '用户名和密码不能为空', data: null };
    return;
  }

  // 查找用户
  const user = await findByUsername(username);
  if (!user) {
    ctx.status = 401;
    ctx.body = { code: 401, message: '用户名或密码错误', data: null };
    return;
  }

  // 验证密码
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    ctx.status = 401;
    ctx.body = { code: 401, message: '用户名或密码错误', data: null };
    return;
  }

  // 生成 Token
  const token = generateToken({ userId: user.id!, username: user.username });

  ctx.body = {
    code: 200,
    message: '登录成功',
    data: {
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    },
  };
};

// 获取当前用户信息
export const getCurrentUser = async (ctx: Context) => {
  const userId = ctx.state.user.userId;
  const user = await findById(userId);

  if (!user) {
    ctx.status = 404;
    ctx.body = { code: 404, message: '用户不存在', data: null };
    return;
  }

  ctx.body = {
    code: 200,
    message: '获取成功',
    data: user,
  };
};