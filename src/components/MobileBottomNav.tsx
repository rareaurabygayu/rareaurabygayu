"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Store, PlaySquare, Info, Phone } from 'lucide-react';
import styles from './MobileBottomNav.module.css';

const navItems = [
  { href: '/', label: 'HOME', icon: Home },
  { href: '/shop', label: 'SHOP', icon: Store },
  { href: '/feeds', label: 'FEEDS', icon: PlaySquare },
  { href: '/about', label: 'ABOUT', icon: Info },
  { href: '/contact', label: 'CONTACT', icon: Phone },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.mobileNav}>
      <div className={styles.navContainer}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
              <div className={styles.iconWrapper}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
              </div>
              {isActive && (
                <div className={styles.activeLabelContainer}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.dot}></span>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
