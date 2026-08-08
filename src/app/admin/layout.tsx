"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Image as ImageIcon, ShoppingCart, Users, Settings, ArrowLeft, BarChart3, Activity, Truck, Star } from "lucide-react";
import styles from "./layout.module.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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

  const staggerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3
      }
    })
  };

  return (
    <div className={styles.adminContainer}>
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={styles.sidebar}
      >
        <div className={styles.logo}>
          <h2 className={styles.logoTitle}>Rare Aura</h2>
          <span className={styles.logoBadge}>Admin</span>
        </div>
        
        <div className={styles.navSection}>
          <span className={styles.navSectionLabel}>Menu</span>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item, i) => (
            <motion.div
              custom={i}
              initial="hidden"
              animate="visible"
              variants={staggerVariants}
              key={item.href}
            >
              <Link 
                href={item.href} 
                className={`${styles.navLink} ${pathname === item.href ? styles.navLinkActive : ""}`}
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div custom={navItems.length} initial="hidden" animate="visible" variants={staggerVariants} className={styles.navSection} style={{ marginTop: "16px" }}>
          <span className={styles.navSectionLabel}>System</span>
        </motion.div>
        <nav className={styles.nav}>
          <motion.div custom={navItems.length + 1} initial="hidden" animate="visible" variants={staggerVariants}>
            <Link 
              href="/admin/settings" 
              className={`${styles.navLink} ${pathname === "/admin/settings" ? styles.navLinkActive : ""}`}
            >
              <Settings size={18} />
              Settings
            </Link>
          </motion.div>
          
          <motion.div custom={navItems.length + 2} initial="hidden" animate="visible" variants={staggerVariants} className={styles.navSection} style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}>
            <span className={styles.navSectionLabel}>Traffic & Data</span>
          </motion.div>
          
          <motion.div custom={navItems.length + 3} initial="hidden" animate="visible" variants={staggerVariants}>
            <Link 
              href="/admin/analytics" 
              className={`${styles.navLink} ${pathname === '/admin/analytics' ? styles.navLinkActive : ''}`}
            >
              <BarChart3 size={18} />
              Analytics
            </Link>
          </motion.div>
          
          <motion.div custom={navItems.length + 4} initial="hidden" animate="visible" variants={staggerVariants}>
            <Link 
              href="/admin/live" 
              className={`${styles.navLink} ${pathname === '/admin/live' ? styles.navLinkActive : ''}`}
            >
              <Activity size={18} />
              Live Website
            </Link>
          </motion.div>
        </nav>

        <div className={styles.sidebarFooter}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/" className={styles.storeLink}>
              <ArrowLeft size={16} />
              Back to Store
            </Link>
          </motion.div>
        </div>
      </motion.aside>
      
      <main className={styles.mainContent}>
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={styles.topBar}
        >
          <div className={styles.breadcrumb}>
            Admin / <span className={styles.currentPath}>{getPageTitle()}</span>
          </div>
          <div className={styles.userMenu}>
            <span className={styles.time}>{time}</span>
            <div className={styles.avatar}>RA</div>
          </div>
        </motion.div>
        <motion.div
          key={pathname} // This triggers re-animation on route change
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={styles.pageContent}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
