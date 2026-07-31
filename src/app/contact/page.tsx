"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { Check, Send } from "lucide-react";
import { useScrollReveal, fadeUp, fadeLeft, fadeRight } from "@/hooks/useScrollReveal";
import styles from "./page.module.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const header = useScrollReveal();
  const left = useScrollReveal();
  const right = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  return (
    <PageTransition>
      <div className={`container ${styles.contactPage}`}>
        <motion.div
          ref={header.ref}
          className={styles.header}
          variants={fadeUp}
          initial="hidden"
          animate={header.inView ? "visible" : "hidden"}
        >
          <p className={styles.eyebrow}>✦ Get in Touch ✦</p>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            Have a question or need assistance? We&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className={styles.contactGrid}>
          <motion.div
            ref={left.ref}
            className={styles.infoPanel}
            variants={fadeLeft}
            initial="hidden"
            animate={left.inView ? "visible" : "hidden"}
          >
            <h3>We&apos;re here for you</h3>
            <p>Our team responds within 24 hours on business days.</p>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📧</span>
              <div><strong>Email</strong><p>hello@rareaura.in</p></div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📱</span>
              <div><strong>WhatsApp</strong><p>+91 98765 43210</p></div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>🕐</span>
              <div><strong>Hours</strong><p>Mon–Sat, 10 AM – 7 PM IST</p></div>
            </div>
          </motion.div>

          <motion.div
            ref={right.ref}
            className={styles.formPanel}
            variants={fadeRight}
            initial="hidden"
            animate={right.inView ? "visible" : "hidden"}
          >
            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}><Check size={32} /></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                <button className={styles.resetBtn} onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                  <div className={styles.field}>
                    <label htmlFor="name">Name *</label>
                    <input type="text" id="name" required placeholder="Your full name" />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email *</label>
                    <input type="email" id="email" required placeholder="your@email.com" />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" placeholder="Order inquiry, sizing help, etc." />
                </div>
                <div className={styles.field}>
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" rows={5} required placeholder="Tell us how we can help..."></textarea>
                </div>
                <button type="submit" className={styles.submitButton} disabled={loading}>
                  {loading ? <span className={styles.spinner} /> : <Send size={16} />}
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
