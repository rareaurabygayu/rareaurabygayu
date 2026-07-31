"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './PageLoader.module.css';

const loadingMessages = [
  "Polishing the pearls...",
  "Curating the collection...",
  "Adding a touch of luxury...",
  "Preparing your experience...",
];

// Fixed positions — no Math.random() in render (prevents SSR hydration mismatch)
const PARTICLES = [
  { left: "5%",   delay: "0.0s", duration: "3s" },
  { left: "12%",  delay: "0.3s", duration: "5s" },
  { left: "20%",  delay: "0.6s", duration: "4s" },
  { left: "28%",  delay: "0.9s", duration: "6s" },
  { left: "35%",  delay: "1.2s", duration: "3s" },
  { left: "42%",  delay: "1.5s", duration: "5s" },
  { left: "50%",  delay: "1.8s", duration: "4s" },
  { left: "57%",  delay: "2.1s", duration: "6s" },
  { left: "63%",  delay: "2.4s", duration: "3s" },
  { left: "70%",  delay: "2.7s", duration: "5s" },
  { left: "76%",  delay: "3.0s", duration: "4s" },
  { left: "82%",  delay: "3.3s", duration: "6s" },
  { left: "88%",  delay: "3.6s", duration: "3s" },
  { left: "93%",  delay: "3.9s", duration: "5s" },
  { left: "8%",   delay: "4.2s", duration: "4s" },
  { left: "16%",  delay: "4.5s", duration: "6s" },
  { left: "32%",  delay: "4.8s", duration: "3s" },
  { left: "48%",  delay: "5.1s", duration: "5s" },
  { left: "66%",  delay: "5.4s", duration: "4s" },
  { left: "79%",  delay: "5.7s", duration: "6s" },
];



type Phase = 'gate' | 'loading' | 'done';

export default function PageLoader() {
  const [phase, setPhase] = useState<Phase>('gate');
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [gateOut, setGateOut] = useState(false);

  // On mount: if session already seen, skip straight to done
  useEffect(() => {
    if (sessionStorage.getItem('rareAuraReady') === '1') {
      setPhase('done');
    }
  }, []);

  // Start loading progress after gate is passed
  const TOTAL_MS = 5000;

  useEffect(() => {
    if (phase !== 'loading') return;

    // Use requestAnimationFrame for the % counter — buttery smooth, no jitter
    let start: number | null = null;
    let raf: number;

    const tick = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.min((elapsed / TOTAL_MS) * 100, 100);
      setProgress(pct);
      if (elapsed < TOTAL_MS) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase('done');
      }
    };
    raf = requestAnimationFrame(tick);

    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1200);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(msgTimer);
    };
  }, [phase]);

  const handleStart = () => {
    // Start music via global event to MusicPlayer
    window.dispatchEvent(new CustomEvent('startBgMusic'));
    
    // Animate gate out, then switch to loading
    setGateOut(true);
    setTimeout(() => setPhase('loading'), 700);
  };

  const handleSkip = () => setPhase('done');
  const handleMouseMove = (e: React.MouseEvent) =>
    setMousePos({ x: e.clientX, y: e.clientY });

  // Lock body scroll while loader is active to prevent background scrolling and double scrollbars
  useEffect(() => {
    if (phase !== 'done') {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [phase]);

  // Fire event so the page can trigger its dramatic entrance
  useEffect(() => {
    if (phase === 'done') {
      // Mark as done in sessionStorage so this session never sees the loader again
      sessionStorage.setItem('rareAuraReady', '1');
      // Scroll to top so the hero is the first thing the user sees
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.dispatchEvent(new CustomEvent('rareAuraReady'));
    }
  }, [phase]);

  return (
    <>
      {phase !== 'done' && (
        <div
          className={styles.loaderContainer}
          onMouseMove={handleMouseMove}
          style={{ '--mouse-x': `${mousePos.x}px`, '--mouse-y': `${mousePos.y}px` } as React.CSSProperties}
        >
        <div className={styles.cursorGlow} />

        {/* ── GATE PHASE ── */}
        {phase === 'gate' && (
          <div className={`${styles.gate} ${gateOut ? styles.gateOut : ''}`}>
            {/* Floating particles */}
            <div className={styles.particles}>
              {PARTICLES.map((p, i) => (
                <span
                  key={i}
                  className={styles.particle}
                  style={{
                    left: p.left,
                    animationDelay: p.delay,
                    animationDuration: p.duration,
                  }}
                />
              ))}
            </div>

            <div className={styles.gateContent}>
              <div className={styles.logoWrapper}>
                <Image
                  src="/rare-aura-logo.png"
                  alt="Rare Aura"
                  width={340}
                  height={130}
                  style={{ objectFit: 'contain' }}
                  className={styles.shimmerLogo}
                  priority
                />
              </div>

              <div className={styles.tagline}>
                <span className={styles.taglineLine} />
                <p className={styles.taglineText}>Timeless Elegance Awaits</p>
                <span className={styles.taglineLine} />
              </div>

              <button className={styles.startBtn} onClick={handleStart}>
                <span className={styles.startBtnInner}>
                  <span className={styles.startBtnRipple} />
                  ✦ &nbsp; Start the Experience &nbsp; ✦
                </span>
              </button>

              <p className={styles.gateHint}>With ambient music · Best with headphones</p>
            </div>
          </div>
        )}

        {/* ── LOADING PHASE ── */}
        {phase === 'loading' && (
          <div className={styles.loaderContent}>
            <div className={styles.logoWrapper}>
              <Image
                src="/rare-aura-logo.png"
                alt="Loading"
                width={400}
                height={150}
                style={{ objectFit: 'contain' }}
                className={styles.shimmerLogo}
                priority
              />
            </div>

            <div className={styles.loadingInfo}>
              <div className={styles.messageWrapper}>
                <p className={styles.loadingMessage} key={messageIndex}>
                  {loadingMessages[messageIndex]}
                </p>
              </div>
              <span className={styles.percentage}>{Math.round(progress)}%</span>
            </div>

            <div className={styles.progressBarContainer}>
              {/* Bar driven by CSS animation — zero JS jitter */}
              <div className={styles.progressBarFill}>
                <div className={styles.progressGlow} />
              </div>
            </div>

            <div className={styles.skipContainer}>
              <button className={`${styles.skipButton} ${styles.showSkip}`} onClick={handleSkip}>
                Enter Boutique
              </button>
            </div>
          </div>
        )}
        </div>
      )}
    </>
  );
}
