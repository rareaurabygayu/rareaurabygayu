"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import styles from './page.module.css';

type Feed = {
  id: string;
  url: string;
  embedCode: string | null;
  videoUrl: string | null;
};

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      }
    };
  }
}

export default function FeedsPage() {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/feeds')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setFeeds(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load feeds:", err);
        setLoading(false);
      });
  }, []);

  // Filter out the video feeds (which go to Watch & Buy)
  const embedFeeds = feeds.filter(f => f.embedCode && !f.videoUrl);

  useEffect(() => {
    if (embedFeeds.length > 0) {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      } else {
        const script = document.createElement('script');
        script.async = true;
        script.src = "//www.instagram.com/embed.js";
        document.body.appendChild(script);
        script.onload = () => {
          if (window.instgrm) window.instgrm.Embeds.process();
        };
      }
    }
  }, [embedFeeds]);

  return (
    <PageTransition>
      <div className={styles.feedsPage}>
        <div className="container">
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.title}>Social Feeds</h1>
            <p className={styles.subtitle}>Watch our latest styling tips directly from Instagram.</p>
          </motion.div>

          {loading ? (
            <div className={styles.loading}>Loading feeds...</div>
          ) : embedFeeds.length === 0 ? (
            <div className={styles.noFeeds}>No feeds available at the moment. Check back soon!</div>
          ) : (
            <div className={styles.grid}>
              {embedFeeds.map((feed, index) => (
                <motion.div 
                  key={feed.id} 
                  className={styles.feedWrapper}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div 
                    className={styles.embedContainer} 
                    dangerouslySetInnerHTML={{ __html: feed.embedCode! }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
