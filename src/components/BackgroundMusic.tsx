"use client";

import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;

    const unmute = () => {
      audio.muted = false;
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    };

    // Unmute on first user gesture
    const events = ["click", "scroll", "keydown", "touchstart", "pointerdown", "mousemove"];
    const handler = () => {
      unmute();
      events.forEach((e) => document.removeEventListener(e, handler));
    };
    events.forEach((e) =>
      document.addEventListener(e, handler, { passive: true })
    );

    return () => {
      events.forEach((e) => document.removeEventListener(e, handler));
    };
  }, []);

  return (
    // autoplay + muted = allowed by all browsers. We unmute on first gesture.
    <audio
      ref={audioRef}
      src="/aarzu-bg-music.mp3"
      autoPlay
      muted
      loop
      preload="auto"
      style={{ display: "none" }}
    />
  );
}

