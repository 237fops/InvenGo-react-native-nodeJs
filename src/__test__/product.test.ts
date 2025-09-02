import request from 'supertest';
import app from '../index';

describe('Product API', () => {
  it('should fetch all products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('name', 'Grenadine');
  });

  it('should fetch a single product by ID', async () => {
    const res = await request(app).get('/api/products/1');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('name', 'Grenadine');
  });

  it('should return 404 for non-existent product', async () => {
    const res = await request(app).get('/api/products/999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('message', 'Product not found');
  });
});