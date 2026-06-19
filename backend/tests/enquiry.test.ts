import request from 'supertest';
import app from '../src/app';
import { Enquiry } from '../src/models/enquiry';

// Mock the Mongoose model to avoid needing a running MongoDB instance
jest.mock('../src/models/enquiry');

describe('Enquiry API Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /health', () => {
    it('should return 200 and healthy status', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Server is healthy');
    });
  });

  describe('POST /api/enquiry', () => {
    const validData = {
      name: 'Rohan Sharma',
      email: 'rohan.sharma@example.com',
      phone: '9876543210',
    };

    it('should successfully register a valid enquiry', async () => {
      // Stub findOne to say email is unique
      (Enquiry.findOne as jest.Mock).mockResolvedValue(null);
      // Stub save to succeed
      Enquiry.prototype.save = jest.fn().mockResolvedValue({
        _id: 'mock-id',
        ...validData,
      });

      const res = await request(app).post('/api/enquiry').send(validData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Registration successful');
    });

    it('should fail registration with invalid input schema', async () => {
      const invalidData = {
        name: 'X', // Too short
        email: 'invalid-email-address',
        phone: '123456', // Too short and doesn't start with 6-9
      };

      const res = await request(app).post('/api/enquiry').send(invalidData);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toHaveLength(3);
      
      const fields = res.body.errors.map((err: any) => err.field);
      expect(fields).toContain('name');
      expect(fields).toContain('email');
      expect(fields).toContain('phone');
    });

    it('should fail registration if email already exists', async () => {
      // Stub findOne to find an existing registration
      (Enquiry.findOne as jest.Mock).mockResolvedValue({
        _id: 'existing-id',
        ...validData,
      });

      const res = await request(app).post('/api/enquiry').send(validData);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors[0].field).toBe('email');
      expect(res.body.errors[0].message).toContain('already registered');
    });
  });
});
