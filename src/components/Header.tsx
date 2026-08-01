"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Search, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import styles from './Header.module.css';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/shop', label: 'SHOP' },
  { href: '/feeds', label: 'FEEDS' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [logoUrl, setLogoUrl] = useState('/rare-aura-logo.png');
  const { items = [], setIsCartOpen } = useCart();

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    fetch('/api/site-images', { cache: 'no-store' })
      .then((r) => r.json())
      .then((imgs: Record<string, string>) => {
        if (imgs.logo) setLogoUrl(imgs.logo);
      })
      .catch(() => {/* keep static fallback */});
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.announcementBar}>
          <div className={styles.marqueeTrack}>
            <div className={styles.marqueeContent}>
              <span>🚚&nbsp; Free Shipping on orders above ₹999</span>
              <span className={styles.sep}>✦</span>
              <span>💎&nbsp; Anti-Tarnish Guarantee — Shine for Years</span>
              <span className={styles.sep}>✦</span>
              <span>🎁&nbsp; Free Gift Wrapping on Orders above ₹1,499</span>
              <span className={styles.sep}>✦</span>
              <span>⭐&nbsp; 10,000+ Happy Customers Across India</span>
              <span className={styles.sep}>✦</span>
              <span>🚚&nbsp; Free Shipping on orders above ₹999</span>
              <span className={styles.sep}>✦</span>
              <span>💎&nbsp; Anti-Tarnish Guarantee — Shine for Years</span>
              <span className={styles.sep}>✦</span>
              <span>🎁&nbsp; Free Gift Wrapping on Orders above ₹1,499</span>
              <span className={styles.sep}>✦</span>
              <span>⭐&nbsp; 10,000+ Happy Customers Across India</span>
              <span className={styles.sep}>✦</span>
            </div>
          </div>
        </div>

        <div className={`container ${styles.headerInner}`}>

          <div className={styles.logo}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
              <Image src={logoUrl} alt="Rare Aura" width={80} height={80} style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }} />
            </Link>
          </div>

          <nav className={styles.nav}>
            <ul className={styles.navList}>
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`${styles.navLink} ${pathname === href ? styles.navActive : ''}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.icons}>
            <button aria-label="Search" className={styles.iconBtn}><Search size={20} /></button>
            <button aria-label="Account" className={`${styles.iconBtn} ${styles.accountIcon}`}><User size={20} /></button>
            <button aria-label="Cart" className={`${styles.iconBtn} ${styles.cartIcon}`} onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={20} />
              <span className={styles.cartCount}>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
