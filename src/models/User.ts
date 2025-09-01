import Realm from 'realm';

export interface Product {
  id: number;
  name: string;
  quantity: number;
  expiration_date?: string;
  warehouse_id: number;
  created_at: string;
}

export interface User {
  id: number;
  username: string;
  role: 'warehouse_employee' | 'store_employee' | 'manager';
  created_at: string;
  token: string;
}

export class ProductSchema extends Realm.Object {
  id!: number;
  name!: string;
  quantity!: number;
  expiration_date?: string;
  warehouse_id!: number;
  created_at!: string;

  static schema = {
    name: 'Product',
    primaryKey: 'id',
    properties: {
      id: 'int',
      name: 'string',
      quantity: 'int',
      expiration_date: 'string?',
      warehouse_id: 'int',
      created_at: 'string',
    },
  };
}

export class UserSchema extends Realm.Object {
  id!: number;
  username!: string;
  role!: string;
  created_at!: string;
  token!: string;

  static schema = {
    name: 'User',
    primaryKey: 'id',
    properties: {
      id: 'int',
      username: 'string',
      role: 'string',
      created_at: 'string',
      token: 'string',
    },
  };
}
