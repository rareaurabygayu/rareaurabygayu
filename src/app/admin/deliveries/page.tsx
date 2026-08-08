"use client";

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useEffect, useState, Fragment } from "react";
import { Search, Truck, Box, CheckCircle } from "lucide-react";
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
  shiprocketOrderId: string | null;
  shiprocketShipmentId: string | null;
  createdAt: string;
  items: OrderItem[];
};

export default function AdminDeliveries() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    setIsLoading(true);
    fetch("/api/admin/orders", { cache: "no-store" })
      .then(r => r.json())
      .then(data => {
        if (data.orders) setOrders(data.orders as Order[]);
        if (data.shiprocketConfigured !== undefined) setIsConfigured(data.shiprocketConfigured);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  };

  const handleSyncShiprocket = async (orderId: string) => {
    setSyncingId(orderId);
    try {
      const res = await fetch("/api/admin/shiprocket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Order synced to Shiprocket successfully!");
        fetchOrders();
      } else {
        alert(`Error: ${data.error} - ${data.details || ''}`);
      }
    } catch (err: any) {
      alert(`Error syncing: ${err.message}`);
    } finally {
      setSyncingId(null);
    }
  };

  const filtered = orders.filter(o =>
    o.customerName.toLowerCase().includes(search.toLowerCase()) ||
    o.customerPhone.includes(search) ||
    o.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <FadeUp delay={0.1} className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Deliveries & Shiprocket</h1>
      </header>

      <div className={styles.panel}>
        <div className={styles.panelHeader} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <h2>Manage Deliveries</h2>
            {isConfigured !== null && (
              <div style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 500,
                background: isConfigured ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
                color: isConfigured ? "#10b981" : "#ef4444",
                border: `1px solid ${isConfigured ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)"}`
              }}>
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%",
                  background: isConfigured ? "#10b981" : "#ef4444",
                  boxShadow: `0 0 8px ${isConfigured ? "#10b981" : "#ef4444"}`
                }} />
                {isConfigured ? "API Connected" : "API Key Missing"}
              </div>
            )}
          </div>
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
                <th>Customer Details</th>
                <th>Total Items</th>
                <th>Shiprocket Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={5}><div className={styles.emptyState}><p>Loading...</p></div></td></tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className={styles.emptyState}>
                      <Truck size={40} className={styles.emptyStateIcon} />
                      <h3>No orders found</h3>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <tr key={order.id}>
                    <td style={{ fontFamily: "monospace", color: "var(--gold)" }}>#{order.id.slice(0, 8)}</td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{order.customerName}</div>
                      <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>{order.customerPhone}</div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>
                        {order.shippingAddress || 'No Address'}
                      </div>
                    </td>
                    <td>
                      {order.items.reduce((acc, item) => acc + item.quantity, 0)} Items
                    </td>
                    <td>
                      {order.shiprocketOrderId ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ color: "#10b981", display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem" }}>
                            <CheckCircle size={14} /> Synced
                          </span>
                          <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
                            Order ID: {order.shiprocketOrderId}
                          </span>
                          {order.shiprocketShipmentId && (
                            <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
                              Shipment ID: {order.shiprocketShipmentId}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span style={{ color: "#f59e0b", fontSize: "0.85rem" }}>Pending Sync</span>
                      )}
                    </td>
                    <td>
                      {!order.shiprocketOrderId && (
                        <button 
                          className={styles.primaryBtn}
                          onClick={() => handleSyncShiprocket(order.id)}
                          disabled={syncingId === order.id}
                          style={{ padding: "6px 12px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}
                        >
                          <Box size={14} />
                          {syncingId === order.id ? 'Syncing...' : 'Push to Shiprocket'}
                        </button>
                      )}
                      {order.shiprocketOrderId && (
                        <a 
                          href="https://app.shiprocket.in/seller/orders" 
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.secondaryBtn}
                          style={{ padding: "6px 12px", fontSize: "0.85rem", display: "inline-flex", textDecoration: "none" }}
                        >
                          Track in Shiprocket
                        </a>
                      )}
                    </td>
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

