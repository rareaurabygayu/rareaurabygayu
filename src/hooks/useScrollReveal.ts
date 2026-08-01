import { useRef, useState, useEffect } from "react";

interface ScrollRevealOptions {
  /** How much of the element must be visible to trigger (0–1). Default: 0.08 */
  amount?: number;
  /** Only animate once. Default: true */
  once?: boolean;
}

export function useScrollReveal({ amount = 0.08, once = true }: ScrollRevealOptions = {}) {
  const ref = useRef<any>(null);
  const [inView, setInView] = useState(false);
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
        setInView(true);
        if (once) observer.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, { threshold: 0, rootMargin: "-20px 0px" });
    
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [amount, once, isReady]);

  return { ref, inView };
}

/* ── Pre-built animation variants ────────────────────────────────── */

export const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -56 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 56 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

/** Stagger container — children animate one after another */
export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Child item for use inside staggerContainer */
export const staggerItem = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};
