// Cache invalidated at 17:11
import { NextResponse, NextRequest } from 'next/server';
import db from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const history = searchParams.get('history');

    let activeSessionsResult;

    if (history === 'all') {
      // Fetch latest 100 sessions for lifetime history to avoid massive payloads
      activeSessionsResult = await db.execute({
        sql: "SELECT * FROM SiteSession ORDER BY lastActive DESC LIMIT 100",
        args: []
      });
    } else {
      const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();
      activeSessionsResult = await db.execute({
        sql: "SELECT * FROM SiteSession WHERE lastActive >= ? ORDER BY lastActive DESC",
        args: [twoMinutesAgo]
      });
    }

    const activeSessions = activeSessionsResult.rows.map(row => ({
      id: row.id,
      anonymousId: row.anonymousId,
      leadName: row.leadName,
      currentPath: row.currentPath,
      lastActive: row.lastActive,
      createdAt: row.createdAt,
      events: []
    }));

    for (const session of activeSessions) {
      const eventsResult = await db.execute({
        sql: "SELECT * FROM SiteEvent WHERE sessionId = ? ORDER BY createdAt DESC LIMIT 15",
        args: [session.id as string]
      });
      session.events = eventsResult.rows.map(row => ({
        id: row.id,
        eventType: row.eventType,
        path: row.path,
        targetInfo: row.targetInfo,
        createdAt: row.createdAt
      })) as any;
    }

    return NextResponse.json({ activeSessions });
  } catch (error: any) {
    console.error('Live analytics error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
