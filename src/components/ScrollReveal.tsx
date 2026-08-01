"use client";

import { motion } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export default function ScrollReveal({ children, delay = 0, y = 40, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("rareAuraReady") === "1";
    }
    return false;
  });

  useEffect(() => {
    if (!isReady) {
      const handleReady = () => setIsReady(true);
      window.addEventListener("rareAuraReady", handleReady);
      return () => window.removeEventListener("rareAuraReady", handleReady);
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady || !ref.current) return;
    
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0, rootMargin: "-20px 0px" });
    
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isReady]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
