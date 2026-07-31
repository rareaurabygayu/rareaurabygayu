"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MusicPlayer.module.css";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio.loop = true;
    
    // Check if music was previously unmuted in this session
    const shouldAutoplay = sessionStorage.getItem("rareAuraMusicUnmuted") === "1";
    if (shouldAutoplay) {
      setMuted(false);
      audio.muted = false;
      audio.play().catch(() => {
        // Fallback to muted if browser blocks
        setMuted(true);
        audio.muted = true;
      });
    } else {
      audio.play().catch(() => {});
    }

    const handleStartMusic = () => {
      audio.muted = false;
      setMuted(false);
      audio.play().catch(() => {});
      sessionStorage.setItem("rareAuraMusicUnmuted", "1");
    };

    window.addEventListener("startBgMusic", handleStartMusic);
    return () => window.removeEventListener("startBgMusic", handleStartMusic);
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (muted) {
      audio.muted = false;
      audio.play().catch(() => {});
      setMuted(false);
      sessionStorage.setItem("rareAuraMusicUnmuted", "1");
    } else {
      audio.muted = true;
      setMuted(true);
      sessionStorage.setItem("rareAuraMusicUnmuted", "0");
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/aarzu-bg-music.mp3" preload="auto" muted={muted} />
      
      <button 
        className={`${styles.floatingMusicBtn} ${!muted ? styles.playing : ""}`}
        onClick={toggleMute}
        aria-label={muted ? "Unmute music" : "Mute music"}
        title={muted ? "Tap to unmute" : "Tap to mute"}
      >
        <span className={styles.iconWrapper}>
          {muted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          )}
        </span>
        <span className={styles.label}>
          {muted ? "Tap to unmute" : "Playing"}
        </span>
      </button>
    </>
  );
}
