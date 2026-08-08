'use client';

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useEffect, useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, MousePointerClick, Eye, TrendingUp, Circle } from 'lucide-react';

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('7d');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/analytics/stats?timeframe=${timeframe}`);
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [timeframe]);

  if (loading && !stats) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Premium Analytics...</div>;
  }

  if (!stats || stats.error) {
    return <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>Failed to load analytics data.</div>;
  }

  const { topPages, topClicks, sessions, trafficChart } = stats;

  return (
    <FadeUp delay={0.1}>
      <div style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto', background: '#f8f9fa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a0b2e', margin: '0 0 10px 0' }}>Web Analytics</h1>
          <p style={{ color: '#666', fontSize: '16px', margin: 0 }}>Deep insights into your website traffic and user engagement.</p>
        </div>
        <div>
          <select 
            value={timeframe} 
            onChange={(e) => setTimeframe(e.target.value)}
            style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', fontSize: '14px', fontWeight: 600, color: '#1a0b2e', cursor: 'pointer', outline: 'none' }}
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4af37' }}>
            <Users size={30} />
          </div>
          <div>
            <p style={{ fontSize: '14px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase' }}>Sessions Today</p>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a0b2e', margin: 0 }}>{sessions.today}</h2>
          </div>
        </div>

        <div style={{ background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <TrendingUp size={30} />
          </div>
          <div>
            <p style={{ fontSize: '14px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase' }}>Sessions Yesterday</p>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a0b2e', margin: 0 }}>{sessions.yesterday}</h2>
          </div>
        </div>
      </div>

      {/* Real-Time Traffic Line Chart */}
      <div style={{ background: '#0e0b11', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.15)', marginBottom: '30px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>
            <span style={{ position: 'absolute', width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px 2px rgba(16, 185, 129, 0.5)' }}></span>
          </span>
          Traffic Trend ({timeframe === '7d' ? 'Last 7 Days' : timeframe === '30d' ? 'Last 30 Days' : 'All Time'})
        </h3>
        
        <div style={{ height: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#222" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} tickFormatter={(value) => Math.floor(value).toString()} allowDecimals={false} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#1f1a24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#eab308' }}
              />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stroke="#eab308" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorTraffic)" 
                activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                dot={{ r: 4, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px' }}>
        {/* Top Pages Chart */}
        <div style={{ background: '#fff', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a0b2e', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Eye size={20} color="#d4af37" /> Top Visited Pages
          </h3>
          <div style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPages} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} tick={{ fill: '#666', fontSize: 12 }} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8f9fa' }} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="views" radius={[0, 4, 4, 0]} barSize={25}>
                  {topPages.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#d4af37' : '#e5c158'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Clicks Chart */}
        <div style={{ background: '#fff', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a0b2e', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MousePointerClick size={20} color="#3b82f6" /> Top Clicked Elements
          </h3>
          <div style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topClicks} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} tickFormatter={(val) => val.substring(0, 10) + '...'} />
                <YAxis axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8f9fa' }} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="clicks" radius={[4, 4, 0, 0]} barSize={40}>
                  {topClicks.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#93c5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      </div>
    </FadeUp>
  );
}

