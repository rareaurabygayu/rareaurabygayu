'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, User, MousePointerClick, Clock, ArrowRight } from 'lucide-react';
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

export default function LiveTrafficPage() {
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLiveTraffic = async () => {
    try {
      const res = await fetch('/api/analytics/live');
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
    fetchLiveTraffic();
    const interval = setInterval(fetchLiveTraffic, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block', boxShadow: '0 0 10px #22c55e' }}></span>
          Live Website Traffic
        </h1>
        <button 
          onClick={fetchLiveTraffic}
          style={{ padding: '8px 16px', background: '#d4af37', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        <AnimatePresence>
          {sessions.length === 0 && !loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '8px', border: '1px solid #eaeaea' }}>
              <p style={{ color: '#666', fontSize: '18px' }}>No active users right now.</p>
            </motion.div>
          )}

          {sessions.map((session) => (
            <motion.div 
              key={session.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #f0f0f0' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eaeaea', paddingBottom: '15px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: session.leadName ? '#d4af37' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: session.leadName ? '#fff' : '#6b7280' }}>
                    <User size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 5px 0' }}>
                      {session.leadName ? (
                        <span style={{ color: '#d4af37' }}>{session.leadName} (Lead)</span>
                      ) : (
                        <span>{session.anonymousId}</span>
                      )}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#666', margin: 0, display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Clock size={14} /> Active {Math.floor((Date.now() - new Date(session.lastActive).getTime()) / 1000)}s ago
                    </p>
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '12px', color: '#888', margin: '0 0 5px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Screen</p>
                  <p style={{ fontSize: '16px', fontWeight: 'bold', margin: 0, color: '#1a0b2e', background: '#f3f4f6', padding: '4px 12px', borderRadius: '20px' }}>
                    {session.currentPath || '/'}
                  </p>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', color: '#888', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <MousePointerClick size={16} /> Recent Activity
                </h4>
                {session.events.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
                    {session.events.map(event => (
                      <li key={event.id} style={{ fontSize: '14px', background: '#fafafa', padding: '10px 15px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: '#d4af37', fontWeight: 'bold', minWidth: '80px' }}>
                          {event.eventType === 'click' ? 'CLICKED' : 'VIEWED'}
                        </span>
                        <ArrowRight size={14} color="#ccc" />
                        <span style={{ color: '#333' }}>
                          {event.eventType === 'click' ? event.targetInfo : event.path}
                        </span>
                        <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#999' }}>
                          {new Date(event.createdAt).toLocaleTimeString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ fontSize: '14px', color: '#999', margin: 0, fontStyle: 'italic' }}>No detailed activity recorded yet.</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
