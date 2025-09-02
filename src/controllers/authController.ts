import { Request, Response } from 'express';
import { login } from '../services/authService';

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const result = await login(username, password);
    if (!result) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error });
  }
};