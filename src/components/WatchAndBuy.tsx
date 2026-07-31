"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './WatchAndBuy.module.css';

type Feed = {
  id: string;
  url: string;
  embedCode: string | null;
  videoUrl: string | null;
};

// Fallback if no feeds exist
const MOCK_REELS_DEFAULT = [
  { id: '1', image: "/pearl-necklace.png", link: "#" },
  { id: '2', image: "/drop-earrings.png",  link: "#" },
  { id: '3', image: "/pearl-bracelet.png", link: "#" },
  { id: '4', image: "/kundan-set.png",     link: "#" },
];

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      }
    };
  }
}

export default function WatchAndBuy() {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState(true);
  const [mockReels, setMockReels] = useState(MOCK_REELS_DEFAULT);

  // Fetch fallback reel images from site-images
  useEffect(() => {
    fetch('/api/site-images', { cache: 'no-store' })
      .then((r) => r.json())
      .then((imgs: Record<string, string>) => {
        setMockReels((prev) =>
          prev.map((reel, i) => {
            const key = `watchbuy_${i + 1}`;
            return imgs[key] ? { ...reel, image: imgs[key] } : reel;
          })
        );
      })
      .catch(() => {/* keep static fallbacks */});
  }, []);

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



  const videoFeeds = feeds.filter(f => f.videoUrl);
  const displayItems = videoFeeds.length > 0 ? videoFeeds : mockReels;

  const { ref, inView } = useScrollReveal();

  return (
    <motion.section 
      ref={ref}
      className={styles.watchAndBuySection}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
      }}
    >
      <div className="container">
        <motion.h3 
          className={styles.sectionTitle}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
        >
          Watch and Buy
        </motion.h3>
        
        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack}>
            {displayItems.map((item: any) => (
              <motion.div
                key={item.id}
                className={styles.reelWrapper}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
                }}
              >
                {item.videoUrl ? (
                  <div className={styles.embedWrapper} style={{ background: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <video 
                      src={item.videoUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                ) : (
                  <Link href={item.link || item.url || "#"} className={styles.reelCard}>
                    <Image 
                      src={item.image || "/pearl-necklace.png"} 
                      alt="Social Reel" 
                      fill 
                      style={{ objectFit: 'cover' }} 
                      className={styles.reelImage}
                      unoptimized
                    />
                    <div className={styles.playButton}>
                      <Play fill="#fff" size={24} />
                    </div>
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
          
          <button className={styles.scrollButton} aria-label="Scroll right" onClick={() => {
            const track = document.querySelector(`.${styles.carouselTrack}`);
            if (track) track.scrollBy({ left: 300, behavior: 'smooth' });
          }}>
            <ChevronRight size={24} color="#000" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
