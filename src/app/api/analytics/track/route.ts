// Cache invalidated at 17:21
import { NextResponse } from 'next/server';
import db from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, anonymousId, leadName, currentPath, eventType, targetInfo } = body;

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const anonId = anonymousId ? String(anonymousId) : `Anonymous ${Math.floor(Math.random() * 10000)}`;
    const path = currentPath ? String(currentPath) : '/';
    const lead = leadName ? String(leadName) : null;

    // Upsert the session to keep lastActive updated
    await db.execute({
      sql: `INSERT INTO SiteSession (id, anonymousId, leadName, currentPath, lastActive, createdAt)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
              lastActive = excluded.lastActive,
              currentPath = coalesce(excluded.currentPath, currentPath),
              leadName = coalesce(excluded.leadName, leadName),
              anonymousId = coalesce(excluded.anonymousId, anonymousId)`,
      args: [String(sessionId), anonId, lead, path, now, now]
    });

    // If an event type is provided, log the event
    if (eventType) {
      const eventId = crypto.randomUUID();
      const target = targetInfo ? (typeof targetInfo === 'string' ? targetInfo : JSON.stringify(targetInfo)) : null;
      await db.execute({
        sql: `INSERT INTO SiteEvent (id, sessionId, eventType, path, targetInfo, createdAt)
              VALUES (?, ?, ?, ?, ?, ?)`,
        args: [eventId, String(sessionId), String(eventType), path, target, now]
      });
    }

    return NextResponse.json({ success: true, sessionId });
  } catch (error: any) {
    console.error('Analytics tracking error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

