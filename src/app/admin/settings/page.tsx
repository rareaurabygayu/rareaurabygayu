"use client";

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useState } from "react";
import { Save, Store, MessageSquare, Check } from "lucide-react";
import styles from "../admin.module.css";

export default function AdminSettings() {
  const [toast, setToast] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setToast("Settings saved successfully!");
      setTimeout(() => setToast(""), 3000);
    }, 600);
  };

  return (
    <FadeUp delay={0.1} className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Store Settings</h1>
        <button className={styles.primaryBtn} onClick={handleSave} disabled={isSaving}>
          <Save size={18} /> {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </header>
      
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "rgba(212, 175, 55, 0.1)", padding: "8px", borderRadius: "8px", color: "var(--gold)" }}>
              <Store size={20} />
            </div>
            <h2 style={{ margin: 0 }}>General Information</h2>
          </div>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>Store Name</label>
            <input type="text" defaultValue="Rare Aura" style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", outline: "none", fontSize: "14px" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>Support Email</label>
            <input type="email" defaultValue="support@rareaura.com" style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", outline: "none", fontSize: "14px" }} />
          </div>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "rgba(212, 175, 55, 0.1)", padding: "8px", borderRadius: "8px", color: "var(--gold)" }}>
              <MessageSquare size={20} />
            </div>
            <h2 style={{ margin: 0 }}>Chatbot Configuration</h2>
          </div>
        </div>
        
        <div style={{ display: "grid", gap: "24px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>Welcome Message</label>
            <textarea defaultValue="Hi there! Welcome to Rare Aura. ✨ I'm here to help you find the perfect pearls. What can I assist you with today?" style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", outline: "none", minHeight: "120px", fontFamily: "inherit", fontSize: "14px", resize: "vertical" }}></textarea>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "6px" }}>This message will be shown to users when they first open the chat.</p>
          </div>
          <div>
            <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
              <input type="checkbox" defaultChecked style={{ accentColor: "var(--gold)", width: "18px", height: "18px" }} />
              <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>Require Phone Number before allowing chat</span>
            </label>
          </div>
        </div>
      </div>

      {toast && (
        <div className={styles.toast}>
          <Check size={16} />
          {toast}
        </div>
      )}
    </FadeUp>
  );
}

