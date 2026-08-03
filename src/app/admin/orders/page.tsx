"use client";

import { useEffect, useState, Fragment } from "react";
import { Search, Filter, ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";
import styles from "../admin.module.css";

type OrderItem = {
  id: string;
  quantity: number;
  priceAtTime: number;
  product: {
    name: string;
    category: string;
  };
};

type Order = {
  id: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/admin/orders", { cache: "no-store" })
      .then(r => r.json())
      .then(data => {
        if (data.orders) setOrders(data.orders as Order[]);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = orders.filter(o =>
    o.customerName.toLowerCase().includes(search.toLowerCase()) ||
    o.customerPhone.includes(search) ||
    o.id.toLowerCase().includes(search.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedOrders(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Orders Management</h1>
        <div style={{ display: "flex", gap: "12px" }}>
          <button className={styles.secondaryBtn}>
            <Filter size={16} /> Filter
          </button>
        </div>
      </header>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Recent Orders</h2>
          <div style={{ position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)" }} />
            <input
              type="text"
              placeholder="Search by name, phone, or ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                padding: "10px 10px 10px 36px",
                color: "#fff",
                outline: "none",
                width: "300px",
                fontSize: "14px"
              }}
            />
          </div>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6}><div className={styles.emptyState}><p>Loading...</p></div></td></tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className={styles.emptyState}>
                      <ShoppingBag size={40} className={styles.emptyStateIcon} />
                      <h3>{search ? "No orders match your search" : "No orders yet"}</h3>
                      <p>Orders placed on the storefront will appear here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <Fragment key={order.id}>
                    <tr style={{ background: expandedOrders[order.id] ? "rgba(255,255,255,0.02)" : "transparent" }}>
                      <td style={{ fontFamily: "monospace", color: "var(--gold)" }}>#{order.id.slice(0, 8)}</td>
                      <td>
                        <div style={{ fontWeight: 500 }}>{order.customerName}</div>
                        <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>{order.customerPhone}</div>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>₹{Number(order.totalAmount).toLocaleString("en-IN")}</td>
                      <td>
                        <span className={`${styles.badge} ${
                          order.status === "PENDING" ? styles.badgeProcessing :
                          order.status === "DELIVERED" ? styles.badgeDelivered :
                          styles.badgeShipped
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <button 
                          onClick={() => toggleExpand(order.id)}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "var(--light)",
                            cursor: "pointer",
                            padding: "4px"
                          }}
                        >
                          {expandedOrders[order.id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                      </td>
                    </tr>
                    {expandedOrders[order.id] && (
                      <tr style={{ background: "rgba(0,0,0,0.2)" }}>
                        <td colSpan={6} style={{ padding: "16px 24px" }}>
                          <div style={{ display: "flex", gap: "32px", fontSize: "0.9rem" }}>
                            <div style={{ flex: 1 }}>
                              <h4 style={{ color: "var(--gold)", marginBottom: "12px", fontSize: "0.95rem" }}>Order Items</h4>
                              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                                {order.items.map(item => (
                                  <li key={item.id} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                                    <span>{item.quantity}x {item.product?.name || "Unknown Product"}</span>
                                    <span>₹{(item.quantity * item.priceAtTime).toLocaleString("en-IN")}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div style={{ flex: 1 }}>
                              <h4 style={{ color: "var(--gold)", marginBottom: "12px", fontSize: "0.95rem" }}>Shipping Details</h4>
                              <p style={{ margin: "0 0 8px 0", color: "rgba(255,255,255,0.8)", whiteSpace: "pre-wrap" }}>
                                {order.shippingAddress || "No address provided"}
                              </p>
                              <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                                <label style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "8px" }}>Update Status</label>
                                <select 
                                  defaultValue={order.status}
                                  style={{
                                    background: "var(--midnight)",
                                    color: "var(--light)",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    padding: "6px 12px",
                                    borderRadius: "4px",
                                    outline: "none"
                                  }}
                                >
                                  <option value="PENDING">Pending</option>
                                  <option value="SHIPPED">Shipped</option>
                                  <option value="DELIVERED">Delivered</option>
                                  <option value="CANCELLED">Cancelled</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
