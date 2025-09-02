import bcrypt from 'bcrypt';
import pool from '../../config/db';

async function hashPasswords() {
  const saltRounds = 10;
  const [rows] = await pool.query('SELECT id, password FROM users');
  for (const user of rows as any[]) {
    const hashedPassword = await bcrypt.hash(user.password, saltRounds);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, user.id]);
  }
  console.log('Passwords hashed successfully');
}

hashPasswords().catch(console.error);
