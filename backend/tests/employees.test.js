const request = require('supertest');
const { app, server } = require('../server');

describe('Employee API Tests', () => {
  let createdEmployeeId;

  afterAll((done) => {
    server.close(done);
  });

  // Test GET all employees
  describe('GET /api/employees', () => {
    it('should return all employees', async () => {
      const res = await request(app).get('/api/employees');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  // Test CREATE employee
  describe('POST /api/employees', () => {
    it('should create a new employee', async () => {
      const newEmployee = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        position: 'Software Developer'
      };

      const res = await request(app)
        .post('/api/employees')
        .send(newEmployee);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.name).toBe(newEmployee.name);
      expect(res.body.email).toBe(newEmployee.email);
      expect(res.body.position).toBe(newEmployee.position);
      
      createdEmployeeId = res.body.id;
    });

    it('should return 400 for missing fields', async () => {
      const res = await request(app)
        .post('/api/employees')
        .send({ name: 'Test User' });

      expect(res.statusCode).toBe(400);
    });

    it('should return 400 for invalid email', async () => {
      const res = await request(app)
        .post('/api/employees')
        .send({
          name: 'Test User',
          email: 'invalid-email',
          position: 'Developer'
        });

      expect(res.statusCode).toBe(400);
    });
  });

  // Test GET single employee
  describe('GET /api/employees/:id', () => {
    it('should return a single employee', async () => {
      if (createdEmployeeId) {
        const res = await request(app).get(`/api/employees/${createdEmployeeId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', createdEmployeeId);
      }
    });

    it('should return 404 for non-existent employee', async () => {
      const res = await request(app).get('/api/employees/99999');
      expect(res.statusCode).toBe(404);
    });
  });

  // Test UPDATE employee
  describe('PUT /api/employees/:id', () => {
    it('should update an employee', async () => {
      if (createdEmployeeId) {
        const updatedData = {
          name: 'Updated User',
          email: `updated${Date.now()}@example.com`,
          position: 'Senior Developer'
        };

        const res = await request(app)
          .put(`/api/employees/${createdEmployeeId}`)
          .send(updatedData);

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe(updatedData.name);
        expect(res.body.position).toBe(updatedData.position);
      }
    });

    it('should return 404 for non-existent employee', async () => {
      const res = await request(app)
        .put('/api/employees/99999')
        .send({
          name: 'Test',
          email: 'test@example.com',
          position: 'Developer'
        });

      expect(res.statusCode).toBe(404);
    });
  });

  // Test DELETE employee
  describe('DELETE /api/employees/:id', () => {
    it('should delete an employee', async () => {
      if (createdEmployeeId) {
        const res = await request(app).delete(`/api/employees/${createdEmployeeId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('message');
      }
    });

    it('should return 404 for non-existent employee', async () => {
      const res = await request(app).delete('/api/employees/99999');
      expect(res.statusCode).toBe(404);
    });
  });
});
