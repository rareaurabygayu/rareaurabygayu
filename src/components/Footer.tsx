"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Facebook = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Instagram = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Twitter = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const WhatsApp = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path>
    <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"></path>
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: import('framer-motion').Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glowOverlay}></div>
      
      <motion.div 
        className={`container ${styles.footerInner}`}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={itemVariants} className={styles.footerColumn}>
          <Image src="/rare-aura-logo.png" alt="Rare Aura" width={120} height={120} style={{ objectFit: 'contain', marginBottom: '20px' }} />
          <p>Your one-stop destination for exquisite pearls and jewelry.</p>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="https://wa.me/919763405605" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsApp size={20} /></a>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.footerColumn}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/shop" className={styles.navLink}>Shop All</Link></li>
            <li><Link href="/about" className={styles.navLink}>About Us</Link></li>
            <li><Link href="/contact" className={styles.navLink}>Contact</Link></li>
            <li><Link href="/faq" className={styles.navLink}>FAQ</Link></li>
            <li><Link href="/admin" className={styles.navLink} style={{ color: "var(--gold)" }}>Admin Dashboard</Link></li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.footerColumn}>
          <h4>Policies</h4>
          <ul>
            <li><Link href="/privacy" className={styles.navLink}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={styles.navLink}>Terms of Service</Link></li>
            <li><Link href="/refund" className={styles.navLink}>Refund Policy</Link></li>
            <li><Link href="/shipping" className={styles.navLink}>Shipping Policy</Link></li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.footerColumn}>
          <h4>Newsletter</h4>
          <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Enter your email address" required suppressHydrationWarning />
            <button type="submit">Subscribe</button>
          </form>
        </motion.div>
      </motion.div>
      
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Rare Aura. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
