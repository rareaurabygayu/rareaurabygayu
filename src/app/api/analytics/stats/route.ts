import { NextResponse, NextRequest } from 'next/server';
import db from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const timeframe = searchParams.get('timeframe') || '7d';

    let startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    let daysToFetch = 7;

    if (timeframe === '7d') {
      startDate.setDate(startDate.getDate() - 6);
      daysToFetch = 7;
    } else if (timeframe === '30d') {
      startDate.setDate(startDate.getDate() - 29);
      daysToFetch = 30;
    } else if (timeframe === 'all') {
      startDate = new Date(0);
      daysToFetch = -1;
    } else {
      startDate.setDate(startDate.getDate() - 6);
    }
    
    const startDateIso = startDate.toISOString();

    let pageViewsSql = "SELECT path, COUNT(id) as views FROM SiteEvent WHERE eventType = 'page_view' ";
    let clicksSql = "SELECT targetInfo, COUNT(id) as clicks FROM SiteEvent WHERE eventType = 'click' AND targetInfo IS NOT NULL ";
    let args: string[] = [];

    if (timeframe !== 'all') {
       pageViewsSql += "AND createdAt >= ? ";
       clicksSql += "AND createdAt >= ? ";
       args.push(startDateIso);
    }

    pageViewsSql += "GROUP BY path ORDER BY views DESC LIMIT 10";
    clicksSql += "GROUP BY targetInfo ORDER BY clicks DESC LIMIT 10";

    const pageViewsResult = await db.execute({ sql: pageViewsSql, args });
    const clicksResult = await db.execute({ sql: clicksSql, args });

    // Active sessions today vs yesterday
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayIso = today.toISOString();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayIso = yesterday.toISOString();

    const sessionsTodayResult = await db.execute({ sql: "SELECT COUNT(id) as count FROM SiteSession WHERE createdAt >= ?", args: [todayIso] });
    const sessionsYesterdayResult = await db.execute({ sql: "SELECT COUNT(id) as count FROM SiteSession WHERE createdAt >= ? AND createdAt < ?", args: [yesterdayIso, todayIso] });

    const topPages = pageViewsResult.rows.map(r => ({ name: r.path, views: Number(r.views) }));
    const topClicks = clicksResult.rows.map(c => ({ name: c.targetInfo ? String(c.targetInfo).substring(0, 30) : 'Unknown', clicks: Number(c.clicks) }));

    const trafficChart = [];
    
    let sessionsSql = "SELECT createdAt FROM SiteSession ";
    let sessionArgs: string[] = [];
    if (timeframe !== 'all') {
      sessionsSql += "WHERE createdAt >= ?";
      sessionArgs.push(startDateIso);
    }
    
    const sessionsResult = await db.execute({ sql: sessionsSql, args: sessionArgs });

    const countsByDate: Record<string, number> = {};

    if (timeframe !== 'all') {
       for (let i = 0; i < daysToFetch; i++) {
         const d = new Date(startDate);
         d.setDate(d.getDate() + i);
         const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
         countsByDate[label] = 0;
       }
    }

    for (const row of sessionsResult.rows) {
      const dateObj = new Date(row.createdAt as string);
      const label = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      if (countsByDate[label] !== undefined) {
        countsByDate[label]++;
      } else if (timeframe === 'all') {
         countsByDate[label] = 1;
      }
    }
    
    if (timeframe === 'all') {
      const sortedKeys = Object.keys(countsByDate).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
      for (const date of sortedKeys) {
        trafficChart.push({ date, visitors: countsByDate[date] });
      }
    } else {
       for (const [date, count] of Object.entries(countsByDate)) {
         trafficChart.push({ date, visitors: count });
       }
    }

    return NextResponse.json({
      topPages,
      topClicks,
      trafficChart,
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
