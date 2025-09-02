import request from 'supertest';
import app from '../index';

describe('Auth API', () => {
  it('should login with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'warehouse1', password: 'password123' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('username', 'warehouse1');
    expect(res.body.user).toHaveProperty('role', 'warehouse_employee');
  });

  it('should fail with invalid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'warehouse1', password: 'wrong' });
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('message', 'Invalid credentials');
  });

  it('should fail with missing credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'warehouse1' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message', 'Username and password are required');
  });
});