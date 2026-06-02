import { pool } from '../config/database';

export interface User {
  id?: number;
  username: string;
  password: string;
  email?: string;
  phone?: string;
  role?: string;
  created_at?: Date;
  updated_at?: Date;
}

// 根据用户名查找用户
export const findByUsername = async (username: string): Promise<User | null> => {
  const [rows] = await pool.query(
    'SELECT * FROM users WHERE username = ?',
    [username]
  ) as any;
  return rows[0] || null;
};

// 根据ID查找用户
export const findById = async (id: number): Promise<User | null> => {
  const [rows] = await pool.query(
    'SELECT id, username, email, phone, role, created_at FROM users WHERE id = ?',
    [id]
  ) as any;
  return rows[0] || null;
};

// 创建用户
export const createUser = async (user: User): Promise<number> => {
  const [result] = await pool.query(
    'INSERT INTO users (username, password, email, phone, role) VALUES (?, ?, ?, ?, ?)',
    [user.username, user.password, user.email || null, user.phone || null, user.role || 'user']
  ) as any;
  return result.insertId;
};