import { GET } from '../route';
import db from '@/lib/prisma';

jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    execute: jest.fn(),
  },
}));

jest.mock('next/server', () => ({
  NextResponse: {
    json: (body: any, init?: any) => ({
      status: init?.status || 200,
      json: async () => body,
    }),
  },
}));

describe('API Route: /api/analytics/live', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch recent sessions when no history param is provided', async () => {
    const mockSessionRows = [
      { id: '1', currentPath: '/', duration: 10, isGuest: 1, country: 'US', os: 'Windows', browser: 'Chrome' }
    ];
    const mockEventRows = [
      { id: '10', type: 'page_view', data: '{}' }
    ];
    
    // First call gets sessions, second call gets events
    (db.execute as jest.Mock)
      .mockResolvedValueOnce({ rows: mockSessionRows })
      .mockResolvedValueOnce({ rows: mockEventRows });

    const req = new Request('http://localhost/api/analytics/live') as any;
    req.nextUrl = new URL(req.url);
    const response = await GET(req);
    const data = await response.json();

    expect(db.execute).toHaveBeenCalledWith(expect.objectContaining({
      sql: expect.stringContaining("lastActive >= ?")
    }));
    expect(response.status).toBe(200);
    expect(data.activeSessions.length).toEqual(1);
    expect(data.activeSessions[0].currentPath).toEqual('/');
  });

  it('should fetch all sessions when history=all is provided', async () => {
    const mockSessionRows = [
      { id: '1', currentPath: '/', duration: 10, isGuest: 1, country: 'US', os: 'Windows', browser: 'Chrome' },
      { id: '2', currentPath: '/products', duration: 20, isGuest: 0, country: 'UK', os: 'Mac', browser: 'Safari' }
    ];
    
    (db.execute as jest.Mock)
      .mockResolvedValueOnce({ rows: mockSessionRows })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] });

    const req = new Request('http://localhost/api/analytics/live?history=all') as any;
    req.nextUrl = new URL(req.url);
    const response = await GET(req);
    const data = await response.json();

    expect(db.execute).toHaveBeenCalledWith(expect.objectContaining({
      sql: expect.stringContaining("LIMIT 100")
    }));
    expect(response.status).toBe(200);
    expect(data.activeSessions.length).toBe(2);
  });

  it('should return 500 on database error', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (db.execute as jest.Mock).mockRejectedValueOnce(new Error('DB Error'));

    const req = new Request('http://localhost/api/analytics/live') as any;
    req.nextUrl = new URL(req.url);
    const response = await GET(req);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('DB Error'); // Fixed assertion

    consoleSpy.mockRestore();
  });
});


