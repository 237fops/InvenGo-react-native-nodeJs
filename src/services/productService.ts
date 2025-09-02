import pool from '../../config/db';
import { Product } from '../models/Product';

export const getProducts = async (): Promise<Product[]> => {
  const [rows] = await pool.query('SELECT * FROM products');
return rows as Product[];
};

export const getProductById = async (id: number): Promise<Product | null> => {
  const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
  const products = rows as Product[];
return products.length > 0 ? products[0] : null;
};