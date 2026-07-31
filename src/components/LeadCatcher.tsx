"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./LeadCatcher.module.css";

interface LeadCatcherProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadCatcher({ isOpen, onClose }: LeadCatcherProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setTimeout(onClose, 2800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.88, x: "-50%", y: "-40%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.92, x: "-50%", y: "-45%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            {/* Close */}
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              ✕
            </button>

            {/* Left — image panel */}
            <div className={styles.imageSide}>
              <Image
                src="/pearl-necklace.png"
                alt="Rare Aura Jewellery"
                fill
                style={{ objectFit: "cover" }}
                unoptimized
              />
              <div className={styles.imageOverlay} />
              <div className={styles.imageLabel}>
                <span className={styles.imageBadge}>EXCLUSIVE OFFER</span>
                <p className={styles.imageOffer}>10% OFF<br />Your First Order</p>
              </div>
            </div>

            {/* Right — form panel */}
            <div className={styles.formSide}>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className={styles.formContent}
                  >
                    <p className={styles.eyebrow}>✦ Welcome to Rare Aura ✦</p>
                    <h2 className={styles.headline}>
                      Jewellery That<br />Tells Your Story
                    </h2>
                    <p className={styles.subtext}>
                      Join our inner circle and get <strong>10% off</strong> your first purchase — plus early access to new collections & exclusive drops.
                    </p>

                    <form onSubmit={handleSubmit} className={styles.form}>
                      <div className={styles.inputGroup}>
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={styles.input}
                          required
                        />
                      </div>
                      <div className={styles.inputGroup}>
                        <input
                          type="email"
                          placeholder="Your Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={styles.input}
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className={styles.submitBtn}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className={styles.spinner} />
                        ) : (
                          "✦ Claim My 10% Off"
                        )}
                      </button>
                    </form>

                    <button className={styles.skipLink} onClick={onClose}>
                      No thanks, I&apos;ll pay full price
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className={styles.successContent}
                  >
                    <div className={styles.successIcon}>✦</div>
                    <h2 className={styles.successTitle}>You&apos;re In!</h2>
                    <p className={styles.successText}>
                      Welcome to the Rare Aura family, <strong>{name}</strong>.<br />
                      Your discount code is on its way to <em>{email}</em>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
