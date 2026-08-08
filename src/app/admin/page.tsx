import db from "@/lib/prisma";
import styles from "./admin.module.css";
import FeedManager from "@/components/admin/FeedManager";
import { DollarSign, ShoppingBag, Users, Activity, FileText, Package } from "lucide-react";
import Link from "next/link";
import StorageIndicator from "@/components/admin/StorageIndicator";
import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminDashboard() {
  // ── Fetch real data from DB ───────────────────────────────────────────
  let productCount = 0;
  let customerCount = 0;
  let totalStock = 0;
  let lowStockProducts: any[] = [];
  let recentProducts: any[] = [];

  try {
    const productResult = await db.execute("SELECT * FROM Product ORDER BY updatedAt DESC");
    const products = productResult.rows as any[];
    productCount = products.length;
    totalStock = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
    lowStockProducts = products.filter(p => Number(p.stock) <= 3);
    recentProducts = products.slice(0, 5);
  } catch (e) {
    console.error("Failed to fetch products:", e);
  }

  try {
    const customerResult = await db.execute("SELECT COUNT(*) as count FROM Customer");
    customerCount = Number((customerResult.rows[0] as any)?.count ?? 0);
  } catch (e) {
    console.error("Failed to fetch customers:", e);
  }

  return (
    <div className={styles.dashboard}>
      <FadeUp delay={0.1}>
        <header className={styles.header}>
          <h1>Dashboard Overview</h1>
          <button className={styles.primaryBtn}>
            <FileText size={18} />
            Generate Report
          </button>
        </header>
      </FadeUp>

      {/* ── Stats Grid ── */}
      <StaggerContainer className={styles.statsGrid}>
        <StaggerItem>
          <HoverCard className={styles.statCard}>
            <div className={styles.statHeader}>
              <h3>Products</h3>
              <div className={styles.statIcon}><Package size={20} /></div>
            </div>
            <p className={styles.statValue}>{productCount}</p>
            <span className={`${styles.trend} ${styles.neutral}`}>
              {totalStock} total units in stock
            </span>
          </HoverCard>
        </StaggerItem>

        <StaggerItem>
          <HoverCard className={styles.statCard}>
            <div className={styles.statHeader}>
              <h3>Customers</h3>
              <div className={styles.statIcon}><Users size={20} /></div>
            </div>
            <p className={styles.statValue}>{customerCount.toLocaleString("en-IN")}</p>
            <span className={`${styles.trend} ${customerCount > 0 ? styles.positive : styles.neutral}`}>
              {customerCount > 0 ? `↑ Registered via chatbot` : "No customers yet"}
            </span>
          </HoverCard>
        </StaggerItem>

        <StaggerItem>
          <HoverCard className={styles.statCard}>
            <div className={styles.statHeader}>
              <h3>Low Stock Alerts</h3>
              <div className={styles.statIcon}><Activity size={20} /></div>
            </div>
            <p className={styles.statValue}>{lowStockProducts.length}</p>
            <span className={`${styles.trend} ${lowStockProducts.length > 0 ? styles.negative : styles.positive}`}>
              {lowStockProducts.length > 0 ? `↓ ${lowStockProducts.length} products need restocking` : "✓ All products well-stocked"}
            </span>
          </HoverCard>
        </StaggerItem>

        <StaggerItem>
          <HoverCard className={styles.statCard}>
            <div className={styles.statHeader}>
              <h3>Catalog Health</h3>
              <div className={styles.statIcon}><ShoppingBag size={20} /></div>
            </div>
            <p className={styles.statValue}>{productCount > 0 ? "Active" : "Empty"}</p>
            <span className={`${styles.trend} ${productCount > 0 ? styles.positive : styles.neutral}`}>
              {productCount > 0 ? `↑ ${productCount} products live` : "Add products to get started"}
            </span>
          </HoverCard>
        </StaggerItem>

        <StaggerItem>
          <StorageIndicator />
        </StaggerItem>
      </StaggerContainer>

      {/* ── Recent Products Panel ── */}
      <FadeUp delay={0.2} className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Recent Products</h2>
          <Link href="/admin/products" className={styles.secondaryBtn}>View All</Link>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className={styles.emptyState}>
                      <Package size={40} className={styles.emptyStateIcon} />
                      <h3>No products yet</h3>
                      <p>
                        <Link href="/admin/products" style={{ color: "var(--gold)" }}>Add your first product →</Link>
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                recentProducts.map((product: any) => (
                  <tr key={product.id}>
                    <td style={{ fontWeight: 500 }}>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span className={`${styles.badge} ${
                        Number(product.stock) === 0
                          ? styles.badgeShipped
                          : Number(product.stock) <= 3
                          ? styles.badgeProcessing
                          : styles.badgeDelivered
                      }`}>
                        {Number(product.stock) === 0 ? "Out of Stock" : Number(product.stock) <= 3 ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </FadeUp>

      {/* ── Low Stock Alert ── */}
      {lowStockProducts.length > 0 && (
        <div className={styles.panel} style={{ borderColor: "rgba(239,68,68,0.3)" }}>
          <div className={styles.panelHeader}>
            <h2 style={{ color: "#ef4444" }}>⚠ Low Stock Alerts</h2>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock Remaining</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((product: any) => (
                  <tr key={product.id}>
                    <td style={{ fontWeight: 500 }}>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                    <td>
                      <span className={`${styles.badge} ${Number(product.stock) === 0 ? styles.badgeShipped : styles.badgeProcessing}`}>
                        {product.stock} left
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <FeedManager />
    </div>
  );
}
