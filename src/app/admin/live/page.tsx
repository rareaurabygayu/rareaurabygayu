'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, User, MousePointerClick, Clock, ArrowRight, Flame, ShoppingBag, ShoppingCart, Target, Activity, Eye, Zap, Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type SiteEvent = {
  id: string;
  eventType: string;
  path: string;
  targetInfo: string | null;
  createdAt: string;
};

type ActiveSession = {
  id: string;
  anonymousId: string;
  leadName: string | null;
  currentPath: string | null;
  lastActive: string;
  createdAt: string;
  events: SiteEvent[];
};

function formatDuration(ms: number) {
  if (ms < 0) return '0s';
  const seconds = Math.floor(ms / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

function analyzeSession(session: ActiveSession) {
  let isHighIntent = false;
  let engagementScore = 'Low';
  let viewedProducts = 0;
  
  session.events.forEach(event => {
    if (event.path.includes('/checkout') || event.path.includes('/cart')) {
      isHighIntent = true;
    }
    if (event.eventType === 'click' && event.targetInfo?.toLowerCase().includes('cart')) {
      isHighIntent = true;
    }
    if (event.path.startsWith('/product/') && event.eventType === 'page_view') {
      viewedProducts++;
    }
  });

  const durationMs = new Date(session.lastActive).getTime() - new Date(session.createdAt).getTime();
  const durationMins = durationMs / (1000 * 60);

  let engagementPercentage = 30; // base low

  if (isHighIntent || session.events.length >= 10 || durationMins > 5) {
    engagementScore = 'High';
    engagementPercentage = Math.min(100, 70 + (session.events.length * 2));
  } else if (session.events.length >= 4 || durationMins > 1) {
    engagementScore = 'Medium';
    engagementPercentage = Math.min(69, 40 + (session.events.length * 3));
  }

  let summary = 'Browsing';
  if (isHighIntent) {
    summary = 'Showing high purchase intent';
  } else if (viewedProducts > 0) {
    summary = `Viewed ${viewedProducts} products`;
  }

  return { isHighIntent, engagementScore, engagementPercentage, durationMs, summary };
}

export default function LiveTrafficPage() {
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'live' | 'history'>('live');

  const fetchLiveTraffic = async (mode: 'live' | 'history') => {
    try {
      const url = mode === 'history' ? '/api/analytics/live?history=all' : '/api/analytics/live';
      const res = await fetch(url);
      const data = await res.json();
      if (data.activeSessions) {
        setSessions(data.activeSessions);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchLiveTraffic(viewMode);
    
    if (viewMode === 'live') {
      const interval = setInterval(() => fetchLiveTraffic('live'), 5000); // refresh every 5s
      return () => clearInterval(interval);
    }
  }, [viewMode]);

  // Compute live KPIs
  const totalActive = sessions.length;
  let totalDuration = 0;
  let highIntentCount = 0;

  sessions.forEach(s => {
    const { isHighIntent, durationMs } = analyzeSession(s);
    if (isHighIntent) highIntentCount++;
    totalDuration += durationMs;
  });

  const avgDurationMs = totalActive > 0 ? totalDuration / totalActive : 0;

  return (
    <div style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto', background: '#0e0b11', minHeight: '100vh', color: '#fff' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '16px', height: '16px' }}>
              <span style={{ position: 'absolute', width: '16px', height: '16px', backgroundColor: viewMode === 'live' ? '#10b981' : '#6b7280', borderRadius: '50%', opacity: 0.2, animation: viewMode === 'live' ? 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite' : 'none' }}></span>
              <span style={{ position: 'absolute', width: '10px', height: '10px', backgroundColor: viewMode === 'live' ? '#10b981' : '#6b7280', borderRadius: '50%', boxShadow: viewMode === 'live' ? '0 0 10px #10b981' : 'none' }}></span>
            </span>
            {viewMode === 'live' ? 'Live Command Center' : 'Lifetime History'}
          </h1>
          <p style={{ color: '#888', fontSize: '16px', margin: 0 }}>
            {viewMode === 'live' ? 'Real-time monitoring of user activity and engagement.' : 'Viewing up to 100 recent sessions across time.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <button
              onClick={() => setViewMode('live')}
              style={{ padding: '6px 16px', borderRadius: '6px', background: viewMode === 'live' ? 'rgba(255,255,255,0.1)' : 'transparent', color: viewMode === 'live' ? '#fff' : '#888', border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: viewMode === 'live' ? 'bold' : 'normal' }}
            >
              Live
            </button>
            <button
              onClick={() => setViewMode('history')}
              style={{ padding: '6px 16px', borderRadius: '6px', background: viewMode === 'history' ? 'rgba(255,255,255,0.1)' : 'transparent', color: viewMode === 'history' ? '#fff' : '#888', border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: viewMode === 'history' ? 'bold' : 'normal' }}
            >
              Lifetime
            </button>
          </div>
          <button 
            onClick={() => fetchLiveTraffic(viewMode)}
            style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.2s ease', backdropFilter: 'blur(10px)' }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '40px' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ background: 'linear-gradient(145deg, #16121d 0%, #0e0b11 100%)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <User size={30} />
          </div>
          <div>
            <p style={{ fontSize: '13px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Users</p>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#fff', margin: 0 }}>{totalActive}</h2>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ background: 'linear-gradient(145deg, #16121d 0%, #0e0b11 100%)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '150px', background: 'radial-gradient(circle at right, rgba(239,68,68,0.1) 0%, transparent 70%)' }}></div>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
            <Zap size={30} />
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: '13px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>High Intent Leads</p>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#fff', margin: 0 }}>{highIntentCount}</h2>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: 'linear-gradient(145deg, #16121d 0%, #0e0b11 100%)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
            <Timer size={30} />
          </div>
          <div>
            <p style={{ fontSize: '13px', color: '#888', margin: '0 0 5px 0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Avg Duration</p>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#fff', margin: 0 }}>{formatDuration(avgDurationMs)}</h2>
          </div>
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
        <AnimatePresence>
          {sessions.length === 0 && !loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '60px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <p style={{ color: '#888', fontSize: '18px' }}>No users are currently navigating the site.</p>
            </motion.div>
          )}

          {sessions.map((session) => {
            const { isHighIntent, engagementScore, engagementPercentage, durationMs, summary } = analyzeSession(session);
            
            const isAdmin = session.currentPath?.startsWith('/admin') || session.events.some(e => e.path.startsWith('/admin'));
            const displayName = session.leadName ? session.leadName : (isAdmin ? 'Admin' : `Guest_${session.anonymousId.substring(0,6)}`);
            const avatarBg = isAdmin ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)' : (session.leadName ? 'linear-gradient(135deg, #d4af37, #b7952f)' : 'rgba(255,255,255,0.05)');
            const avatarColor = (isAdmin || session.leadName) ? '#fff' : '#888';

            return (
              <motion.div 
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                style={{ 
                  background: 'linear-gradient(180deg, #1a1622 0%, #120e18 100%)', 
                  borderRadius: '20px', 
                  padding: '30px', 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                  border: isHighIntent ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(255,255,255,0.05)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Intent Glow Background */}
                {isHighIntent && (
                  <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(239,68,68,0.15) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }}></div>
                )}

                {isHighIntent && (
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #ef4444, #f97316)' }}></div>
                )}

                <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '25px', marginBottom: '25px' }}>
                  
                  {/* Left: User Info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ position: 'relative' }}>
                      <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: avatarColor, border: '1px solid rgba(255,255,255,0.1)' }}>
                        <User size={28} />
                      </div>
                      {isHighIntent && (
                        <div style={{ position: 'absolute', bottom: -5, right: -5, background: '#ef4444', borderRadius: '50%', padding: '4px', border: '2px solid #1a1622', boxShadow: '0 0 10px rgba(239,68,68,0.5)' }}>
                          <Flame size={12} color="#fff" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 6px 0', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: isAdmin ? '#a78bfa' : (session.leadName ? '#d4af37' : '#fff') }}>
                          {displayName}
                        </span>
                        {isHighIntent && (
                          <span style={{ fontSize: '11px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '4px 8px', borderRadius: '20px', fontWeight: 'bold', letterSpacing: '1px', border: '1px solid rgba(239,68,68,0.2)' }}>HIGH INTENT</span>
                        )}
                      </h3>
                      <div style={{ display: 'flex', gap: '15px', color: '#888', fontSize: '13px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Clock size={14} color="#666" /> Active {Math.floor((Date.now() - new Date(session.lastActive).getTime()) / 1000)}s ago
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Activity size={14} color="#666" /> Duration: {formatDuration(durationMs)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right: Engagement & Current Screen */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '40px', alignItems: 'center' }}>
                    
                    {/* Engagement Bar */}
                    <div style={{ width: '150px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Engagement</span>
                        <span style={{ fontSize: '12px', color: engagementScore === 'High' ? '#10b981' : engagementScore === 'Medium' ? '#eab308' : '#888', fontWeight: 'bold' }}>{engagementScore}</span>
                      </div>
                      <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${engagementPercentage}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          style={{ height: '100%', background: engagementScore === 'High' ? 'linear-gradient(90deg, #10b981, #34d399)' : engagementScore === 'Medium' ? 'linear-gradient(90deg, #eab308, #facc15)' : 'linear-gradient(90deg, #6b7280, #9ca3af)', borderRadius: '10px' }}
                        />
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Current Screen</p>
                      <p style={{ fontSize: '15px', fontWeight: 'bold', margin: 0, color: '#3b82f6', background: 'rgba(59,130,246,0.1)', padding: '6px 14px', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.2)' }}>
                        {session.currentPath || '/'}
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h4 style={{ fontSize: '14px', color: '#aaa', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Target size={16} /> Activity Stream <span style={{ color: '#fff', fontWeight: 'bold', marginLeft: '5px', padding: '2px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', fontSize: '12px' }}>{summary}</span>
                  </h4>
                  {session.events.length > 0 ? (
                    <div style={{ display: 'grid', gap: '12px' }}>
                      {session.events.map((event, idx) => {
                        const isCartAction = event.eventType === 'click' && event.targetInfo?.toLowerCase().includes('cart');
                        const isCheckout = event.path.includes('checkout');
                        const isProduct = event.path.includes('product');
                        
                        let Icon = MousePointerClick;
                        let iconColor = '#888';
                        let badgeBg = 'rgba(255,255,255,0.05)';
                        let textColor = '#aaa';
                        let actionText = event.eventType === 'click' ? 'CLICKED' : 'VIEWED';
                        let label = event.eventType === 'click' ? event.targetInfo : event.path;
                        
                        if (isCartAction) {
                          Icon = ShoppingCart;
                          iconColor = '#10b981';
                          badgeBg = 'rgba(16, 185, 129, 0.15)';
                          textColor = '#34d399';
                          actionText = 'ADDED TO CART';
                        } else if (isCheckout) {
                          Icon = ShoppingBag;
                          iconColor = '#ef4444';
                          badgeBg = 'rgba(239, 68, 68, 0.15)';
                          textColor = '#f87171';
                        } else if (isProduct) {
                          Icon = Eye;
                          iconColor = '#3b82f6';
                          badgeBg = 'rgba(59, 130, 246, 0.1)';
                          textColor = '#60a5fa';
                        }

                        return (
                          <motion.div 
                            key={event.id}
                            whileHover={{ scale: 1.01, x: 5 }}
                            style={{ fontSize: '14px', background: 'rgba(255,255,255,0.02)', padding: '12px 20px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '15px', border: `1px solid rgba(255,255,255,0.03)`, cursor: 'default' }}
                          >
                            <div style={{ background: badgeBg, padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Icon size={16} color={iconColor} />
                            </div>
                            <span style={{ color: iconColor, fontSize: '11px', fontWeight: '900', letterSpacing: '1px' }}>
                              {actionText}
                            </span>
                            <span style={{ color: '#eee', fontWeight: isCartAction || isCheckout ? 'bold' : 'normal' }}>
                              {label}
                            </span>
                            <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#666' }}>
                              {new Date(event.createdAt).toLocaleTimeString()}
                            </span>
                          </motion.div>
                        )
                      })}
                    </div>
                  ) : (
                    <p style={{ fontSize: '14px', color: '#666', margin: 0, fontStyle: 'italic', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', textAlign: 'center' }}>No detailed activity recorded yet.</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
