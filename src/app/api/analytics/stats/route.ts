// Cache invalidated at 17:11
import { NextResponse } from 'next/server';
import db from '@/lib/prisma';

export async function GET() {
  try {
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);
    const last30DaysIso = last30Days.toISOString();

    // Fetch page views
    const pageViewsResult = await db.execute({
      sql: "SELECT path, COUNT(id) as views FROM SiteEvent WHERE eventType = 'page_view' AND createdAt >= ? GROUP BY path ORDER BY views DESC LIMIT 10",
      args: [last30DaysIso]
    });

    // Fetch clicks
    const clicksResult = await db.execute({
      sql: "SELECT targetInfo, COUNT(id) as clicks FROM SiteEvent WHERE eventType = 'click' AND createdAt >= ? AND targetInfo IS NOT NULL GROUP BY targetInfo ORDER BY clicks DESC LIMIT 10",
      args: [last30DaysIso]
    });

    // Get active sessions today vs yesterday
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayIso = today.toISOString();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayIso = yesterday.toISOString();

    const sessionsTodayResult = await db.execute({
      sql: "SELECT COUNT(id) as count FROM SiteSession WHERE createdAt >= ?",
      args: [todayIso]
    });

    const sessionsYesterdayResult = await db.execute({
      sql: "SELECT COUNT(id) as count FROM SiteSession WHERE createdAt >= ? AND createdAt < ?",
      args: [yesterdayIso, todayIso]
    });

    // Format for charts
    const topPages = pageViewsResult.rows.map(r => ({
      name: r.path,
      views: Number(r.views)
    }));

    const topClicks = clicksResult.rows.map(c => ({
      name: c.targetInfo ? String(c.targetInfo).substring(0, 30) : 'Unknown',
      clicks: Number(c.clicks)
    }));

    // Traffic last 7 days
    const trafficLast7Days = [];
    const _7daysAgo = new Date();
    _7daysAgo.setDate(_7daysAgo.getDate() - 6);
    _7daysAgo.setHours(0, 0, 0, 0);

    const sessions7DaysResult = await db.execute({
      sql: "SELECT createdAt FROM SiteSession WHERE createdAt >= ?",
      args: [_7daysAgo.toISOString()]
    });

    const countsByDate: Record<string, number> = {};
    for (let i = 0; i < 7; i++) {
      const d = new Date(_7daysAgo);
      d.setDate(d.getDate() + i);
      const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      countsByDate[label] = 0;
    }

    for (const row of sessions7DaysResult.rows) {
      const dateObj = new Date(row.createdAt as string);
      const label = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      if (countsByDate[label] !== undefined) {
        countsByDate[label]++;
      }
    }

    for (const [date, count] of Object.entries(countsByDate)) {
      trafficLast7Days.push({ date, visitors: count });
    }

    return NextResponse.json({
      topPages,
      topClicks,
      trafficLast7Days,
      sessions: {
        today: Number(sessionsTodayResult.rows[0].count),
        yesterday: Number(sessionsYesterdayResult.rows[0].count)
      }
    });
  } catch (error: any) {
    console.error('Analytics stats error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
