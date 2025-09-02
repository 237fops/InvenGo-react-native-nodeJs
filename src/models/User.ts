export interface User {
  id: number;
  username: string;
  password: string; // Hashed
  role: 'warehouse_employee' | 'store_employee' | 'manager';
  created_at: string;
}