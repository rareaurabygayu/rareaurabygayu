import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import db from "@/lib/prisma";
import { Download, Users } from "lucide-react";
import styles from "../admin.module.css";

// Prevent Next.js from caching this admin page statically
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CustomersAdminPage() {
  const result = await db.execute("SELECT * FROM Customer ORDER BY createdAt DESC");
  const customers = result.rows as any[];

  return (
    <FadeUp delay={0.1} className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Customers</h1>
        <button className={styles.secondaryBtn}>
          <Download size={16} /> Export CSV
        </button>
      </header>
      
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Customer Directory</h2>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Joined Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className={styles.emptyState}>
                      <Users size={48} className={styles.emptyStateIcon} />
                      <h3>No customers yet</h3>
                      <p>Leads captured by the chatbot will appear here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr key={customer.id}>
                    <td style={{ fontWeight: 500, fontFamily: "monospace" }}>#{customer.id.substring(0, 8)}</td>
                    <td>{customer.name || "Anonymous"}</td>
                    <td>{customer.phone}</td>
                    <td>{new Date(customer.createdAt).toLocaleDateString()}</td>
                    <td><span className={`${styles.badge} ${styles.badgeDelivered}`}>Active</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </FadeUp>
  );
}

