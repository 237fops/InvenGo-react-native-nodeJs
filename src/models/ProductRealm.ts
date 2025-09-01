import Realm from 'realm';

// Realm model for Product (to support offline storage)
export class Product extends Realm.Object {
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
