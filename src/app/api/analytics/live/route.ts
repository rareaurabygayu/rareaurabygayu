// Cache invalidated at 17:11
import { NextResponse } from 'next/server';
import db from '@/lib/prisma';

export async function GET() {
  try {
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();

    const activeSessionsResult = await db.execute({
      sql: "SELECT * FROM SiteSession WHERE lastActive >= ? ORDER BY lastActive DESC",
      args: [twoMinutesAgo]
    });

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
        sql: "SELECT * FROM SiteEvent WHERE sessionId = ? ORDER BY createdAt DESC LIMIT 5",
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

