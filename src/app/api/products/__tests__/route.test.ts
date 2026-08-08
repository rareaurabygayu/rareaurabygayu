import { GET, POST } from '../route';
import db from '@/lib/prisma';

// Mock the database module
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    execute: jest.fn(),
  },
}));

// Mock next/server
jest.mock('next/server', () => ({
  NextResponse: {
    json: (body: any, init?: any) => ({
      status: init?.status || 200,
      json: async () => body,
    }),
  },
}));

describe('API Route: /api/products', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET method', () => {
    it('should return a list of products on success', async () => {
      const mockRows = [
        { id: '1', name: 'Product 1', price: 100 },
        { id: '2', name: 'Product 2', price: 200 }
      ];
      
      (db.execute as jest.Mock).mockResolvedValueOnce({ rows: mockRows });

      const response = await GET();
      const data = await response.json();

      expect(db.execute).toHaveBeenCalledWith("SELECT * FROM Product ORDER BY createdAt DESC");
      expect(response.status).toBe(200);
      expect(data).toEqual({ products: mockRows });
    });

    it('should return 500 on database error', async () => {
      // Supress console.error to keep test output clean
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      (db.execute as jest.Mock).mockRejectedValueOnce(new Error('DB Error'));

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch products' });
      
      consoleSpy.mockRestore();
    });
  });

  describe('POST method', () => {
    it('should return 400 if required fields are missing', async () => {
      const req = new Request('http://localhost/api/products', {
        method: 'POST',
        body: JSON.stringify({ name: 'Incomplete' }),
      });

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Missing required fields' });
    });

    it('should create a product successfully', async () => {
      const newProduct = {
        name: 'New Product',
        category: 'Rings',
        price: '500',
        stock: '10',
        imageUrl: '/test.png',
      };

      const req = new Request('http://localhost/api/products', {
        method: 'POST',
        body: JSON.stringify(newProduct),
      });

      (db.execute as jest.Mock).mockResolvedValueOnce({});

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.product.name).toBe(newProduct.name);
      
      // Ensure db.execute was called with INSERT statement
      expect(db.execute).toHaveBeenCalled();
      const callArgs = (db.execute as jest.Mock).mock.calls[0][0];
      expect(callArgs.sql).toContain('INSERT INTO Product');
      expect(callArgs.args[1]).toBe(newProduct.name);
      expect(callArgs.args[2]).toBe(newProduct.category);
      expect(callArgs.args[3]).toBe(500);
      expect(callArgs.args[4]).toBe(10);
    });
    
    it('should return 500 on database error during insertion', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      const newProduct = {
        name: 'New Product',
        category: 'Rings',
        price: '500',
        stock: '10',
        imageUrl: '/test.png',
      };

      const req = new Request('http://localhost/api/products', {
        method: 'POST',
        body: JSON.stringify(newProduct),
      });

      (db.execute as jest.Mock).mockRejectedValueOnce(new Error('Insert Failed'));

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to create product' });
      
      consoleSpy.mockRestore();
    });
  });
});
