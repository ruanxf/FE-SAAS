import { pool } from '../config/database';

export interface Car {
  id?: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  color: string;
  status: 'available' | 'sold' | 'reserved';
  description?: string;
  image_url?: string;
  created_at?: Date;
  updated_at?: Date;
}

// 获取汽车列表（支持分页和筛选）
export const findCars = async (
  page: number = 1,
  pageSize: number = 10,
  filters: Partial<Car> = {}
): Promise<{ list: Car[]; total: number }> => {
  let sql = 'SELECT * FROM cars WHERE 1=1';
  const params: any[] = [];

  if (filters.brand) {
    sql += ' AND brand LIKE ?';
    params.push(`%${filters.brand}%`);
  }
  if (filters.model) {
    sql += ' AND model LIKE ?';
    params.push(`%${filters.model}%`);
  }
  if (filters.status) {
    sql += ' AND status = ?';
    params.push(filters.status);
  }

  // 获取总数
  const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as total');
  const [countResult] = await pool.query(countSql, params) as any;
  const total = countResult[0].total;

  // 分页
  sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(pageSize, (page - 1) * pageSize);

  const [rows] = await pool.query(sql, params) as any;
  return { list: rows, total };
};

// 根据ID获取汽车
export const findCarById = async (id: number): Promise<Car | null> => {
  const [rows] = await pool.query(
    'SELECT * FROM cars WHERE id = ?',
    [id]
  ) as any;
  return rows[0] || null;
};

// 创建汽车
export const createCar = async (car: Car): Promise<number> => {
  const [result] = await pool.query(
    'INSERT INTO cars (brand, model, year, price, color, status, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [car.brand, car.model, car.year, car.price, car.color, car.status || 'available', car.description, car.image_url]
  ) as any;
  return result.insertId;
};

// 更新汽车
export const updateCar = async (id: number, car: Partial<Car>): Promise<boolean> => {
  const fields = Object.keys(car)
    .filter(key => car[key as keyof Car] !== undefined)
    .map(key => `${key} = ?`)
    .join(', ');

  if (!fields) return false;

  const values = Object.values(car).filter(v => v !== undefined);
  const [result] = await pool.query(
    `UPDATE cars SET ${fields} WHERE id = ?`,
    [...values, id]
  ) as any;
  return result.affectedRows > 0;
};

// 删除汽车
export const deleteCar = async (id: number): Promise<boolean> => {
  const [result] = await pool.query(
    'DELETE FROM cars WHERE id = ?',
    [id]
  ) as any;
  return result.affectedRows > 0;
};