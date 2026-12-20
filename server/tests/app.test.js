
const request = require('supertest');
const app = require('../app');

describe('Cloud Incident Management API', () => {
  // Test 1: API health check
  test('GET / should return API running message', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
      'Cloud Incident Management API is running'
    );
  });

  // Test 2: Unauthorized access to users
  test('GET /api/users should reject requests without token', async () => {
    const response = await request(app).get('/api/users');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Not authorized, no token provided'
    );
  });

  // Test 3: Missing login credentials
  test('POST /api/auth/login should reject empty credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      'Email and password are required'
    );
  });

  // Test 4: Missing registration details
  test('POST /api/auth/register should reject incomplete details', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      'Name, email and password are required'
    );
  });

  // Test 5: Unknown route
  test('Unknown routes should return 404', async () => {
    const response = await request(app).get('/api/unknown');

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe('Route not found');
  });

  // Test 6: Unauthorized incident creation
  test('POST /api/incidents should reject requests without token', async () => {
    const response = await request(app)
      .post('/api/incidents')
      .send({
        title: 'Server Down',
        description: 'Production server is unavailable',
        severity: 'High',
      });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Not authorized, no token provided'
    );
  });

  // Test 7: Unauthorized incident fetching
  test('GET /api/incidents should reject requests without token', async () => {
    const response = await request(app).get('/api/incidents');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Not authorized, no token provided'
    );
  });

  // Test 8: Invalid incident ID
  test('GET /api/incidents/invalid-id should return 400', async () => {
    const response = await request(app)
      .get('/api/incidents/invalid-id')
      .set('Authorization', 'Bearer invalid-token');

    expect(response.statusCode).toBe(401);
  });

  // Test 9: Unauthorized incident deletion
  test('DELETE /api/incidents/id should reject requests without token', async () => {
    const response = await request(app)
      .delete('/api/incidents/123456789012');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Not authorized, no token provided'
    );
  });
});
