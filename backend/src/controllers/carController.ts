import { Context } from 'koa';
import { findCars, findCarById, createCar as createCarModel, updateCar as updateCarModel, deleteCar as deleteCarModel } from '../models/car';

// 获取汽车列表
export const getCarList = async (ctx: Context) => {
  const { page = 1, pageSize = 10, brand, model, status } = ctx.query as any;

  const result = await findCars(
    Number(page),
    Number(pageSize),
    { brand, model, status }
  );

  ctx.body = {
    code: 200,
    message: '获取成功',
    data: {
      list: result.list,
      total: result.total,
      page: Number(page),
      pageSize: Number(pageSize),
    },
  };
};

// 获取单辆汽车
export const getCarDetail = async (ctx: Context) => {
  const id = Number(ctx.params.id);

  const car = await findCarById(id);

  if (!car) {
    ctx.status = 404;
    ctx.body = { code: 404, message: '汽车不存在', data: null };
    return;
  }

  ctx.body = {
    code: 200,
    message: '获取成功',
    data: car,
  };
};

// 创建汽车
export const createCar = async (ctx: Context) => {
  const { brand, model, year, price, color, status, description, imageUrl } = ctx.request.body as any;

  if (!brand || !model || !year || !price || !color) {
    ctx.status = 400;
    ctx.body = { code: 400, message: '品牌、型号、年份、价格、颜色不能为空', data: null };
    return;
  }

  const carId = await createCarModel({
    brand,
    model,
    year,
    price,
    color,
    status: status || 'available',
    description,
    image_url: imageUrl,
  });

  const car = await findCarById(carId);

  ctx.status = 201;
  ctx.body = {
    code: 201,
    message: '创建成功',
    data: car,
  };
};

// 更新汽车
export const updateCar = async (ctx: Context) => {
  const id = Number(ctx.params.id);
  const { brand, model, year, price, color, status, description, imageUrl } = ctx.request.body as any;

  const success = await updateCarModel(id, {
    brand,
    model,
    year,
    price,
    color,
    status,
    description,
    image_url: imageUrl,
  });

  if (!success) {
    ctx.status = 404;
    ctx.body = { code: 404, message: '汽车不存在', data: null };
    return;
  }

  const car = await findCarById(id);

  ctx.body = {
    code: 200,
    message: '更新成功',
    data: car,
  };
};

// 删除汽车
export const deleteCar = async (ctx: Context) => {
  const id = Number(ctx.params.id);

  const success = await deleteCarModel(id);

  if (!success) {
    ctx.status = 404;
    ctx.body = { code: 404, message: '汽车不存在', data: null };
    return;
  }

  ctx.body = {
    code: 200,
    message: '删除成功',
    data: null,
  };
};