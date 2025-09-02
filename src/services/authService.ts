import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../../config/db';
import { User } from '../models/User';

export interface LoginResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export const login = async (username: string, password: string): Promise<LoginResponse | null> => {
  const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  const users = rows as User[];
  if (users.length === 0) return null;

  const user = users[0];
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) return null;

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'your_jwt_secret', // Update .env
    { expiresIn: '1h' }
  );

  return { token, user: { id: user.id, username: user.username, role: user.role, created_at: user.created_at } };
};