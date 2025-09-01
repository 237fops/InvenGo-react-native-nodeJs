export default interface Product {
  id: number;
  name: string;
  quantity: number;
  expiration_date?: string;
  warehouse_id: number;
  created_at: string;
}