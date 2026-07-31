'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Ensure this runs only on client
    if (typeof window !== 'undefined') {
      let storedSessionId = localStorage.getItem('site_session_id');
      if (!storedSessionId) {
        storedSessionId = `sess_${Math.random().toString(36).substring(2, 15)}`;
        localStorage.setItem('site_session_id', storedSessionId);
      }
      setSessionId(storedSessionId);
    }
  }, []);

  useEffect(() => {
    if (!sessionId) return;

    const sendEvent = async (type: string, info?: string) => {
      try {
        const leadName = localStorage.getItem('lead_name'); 
        await fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            currentPath: pathname,
            eventType: type,
            targetInfo: info,
            leadName
          }),
        });
      } catch (err) {
        console.error('Failed to send analytics', err);
      }
    };

    // 1. Log page view on path change
    sendEvent('page_view');

    // 2. Heartbeat every 10 seconds to keep session active
    const interval = setInterval(() => {
      sendEvent(''); // empty eventType acts as a heartbeat
    }, 10000);

    // 3. Track clicks
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('a, button');
      if (clickable) {
        const text = clickable.textContent?.trim().substring(0, 50) || 'Icon/Button';
        // Avoid spamming empty clicks
        if (text) sendEvent('click', text);
      }
    };

    window.addEventListener('click', handleClick);

    return () => {
      clearInterval(interval);
      window.removeEventListener('click', handleClick);
    };
  }, [pathname, sessionId]);

  return null; // This component doesn't render anything
}
