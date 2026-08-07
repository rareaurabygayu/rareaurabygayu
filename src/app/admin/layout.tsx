"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Image as ImageIcon, ShoppingCart, Users, Settings, ArrowLeft, BarChart3, Activity, Truck, Star } from "lucide-react";
import styles from "./layout.module.css";
import { useState, useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Images", href: "/admin/images", icon: ImageIcon },
    { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Deliveries", href: "/admin/deliveries", icon: Truck },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Reviews", href: "/admin/reviews", icon: Star },
  ];

  const getPageTitle = () => {
    const item = [...navItems, { name: "Settings", href: "/admin/settings" }].find(i => i.href === pathname);
    return item ? item.name : "Admin";
  };

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h2 className={styles.logoTitle}>Rare Aura</h2>
          <span className={styles.logoBadge}>Admin</span>
        </div>
        
        <div className={styles.navSection}>
          <span className={styles.navSectionLabel}>Menu</span>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`${styles.navLink} ${pathname === item.href ? styles.navLinkActive : ""}`}
            >
              <item.icon size={18} />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className={styles.navSection} style={{ marginTop: "16px" }}>
          <span className={styles.navSectionLabel}>System</span>
        </div>
        <nav className={styles.nav}>
          <Link 
            href="/admin/settings" 
            className={`${styles.navLink} ${pathname === "/admin/settings" ? styles.navLinkActive : ""}`}
          >
            <Settings size={18} />
            Settings
          </Link>
          <div className={styles.navSection} style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}>
            <span className={styles.navSectionLabel}>Traffic & Data</span>
          </div>
          
          <Link 
            href="/admin/analytics" 
            className={`${styles.navLink} ${pathname === '/admin/analytics' ? styles.navLinkActive : ''}`}
          >
            <BarChart3 size={18} />
            Analytics
          </Link>
          
          <Link 
            href="/admin/live" 
            className={`${styles.navLink} ${pathname === '/admin/live' ? styles.navLinkActive : ''}`}
          >
            <Activity size={18} />
            Live Website
          </Link>
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.storeLink}>
            <ArrowLeft size={16} />
            Back to Store
          </Link>
        </div>
      </aside>
      
      <main className={styles.mainContent}>
        <div className={styles.topBar}>
          <div className={styles.breadcrumb}>
            <span>Admin</span>
            <span>/</span>
            <span>{getPageTitle()}</span>
          </div>
          <div className={styles.topBarRight}>
            <span className={styles.topBarTime}>{time}</span>
            <div className={styles.topBarAvatar}>RA</div>
          </div>
        </div>
        <div className={styles.pageWrapper}>
          {children}
        </div>
      </main>
    </div>
  );
}
