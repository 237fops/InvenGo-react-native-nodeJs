export interface Product {
id: number;
name: string;
quantity: number;
  expiration_date?: string; // Optional, as it can be null
warehouse_id: number;
created_at: string;
}