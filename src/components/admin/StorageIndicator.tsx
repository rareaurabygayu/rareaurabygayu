"use client";

import { useEffect, useState } from "react";
import { HardDrive } from "lucide-react";
import styles from "../../app/admin/admin.module.css";

export default function StorageIndicator() {
  const [stats, setStats] = useState<{
    totalBytes: number;
    limitBytes: number;
    usedPercentage: number;
    fileCount: number | string;
    configured: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/storage-stats")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setStats(data);
        }
      })
      .catch((err) => console.error("Failed to fetch storage stats", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className={styles.statCard}>
        <div className={styles.statHeader}>
          <h3>Storage (Cloudinary)</h3>
          <div className={styles.statIcon}><HardDrive size={20} /></div>
        </div>
        <p className={styles.statValue}>...</p>
      </div>
    );
  }

  if (!stats || !stats.configured) {
    return (
      <div className={styles.statCard}>
        <div className={styles.statHeader}>
          <h3>Storage (Cloudinary)</h3>
          <div className={styles.statIcon}><HardDrive size={20} /></div>
        </div>
        <p className={styles.statValue}>Not Configured</p>
        <span className={`${styles.trend} ${styles.negative}`}>
          Add Cloudinary credentials
        </span>
      </div>
    );
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 MB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className={styles.statCard}>
      <div className={styles.statHeader}>
        <h3>Storage (Cloudinary)</h3>
        <div className={styles.statIcon}><HardDrive size={20} /></div>
      </div>
      <p className={styles.statValue}>{formatBytes(stats.totalBytes)}</p>
      <div style={{ marginTop: "12px", background: "rgba(255,255,255,0.1)", borderRadius: "10px", height: "6px", overflow: "hidden" }}>
        <div style={{ 
          height: "100%", 
          width: `${stats.usedPercentage}%`, 
          background: stats.usedPercentage > 90 ? "#ef4444" : "var(--gold)",
          transition: "width 0.5s ease"
        }} />
      </div>
      <span className={`${styles.trend} ${styles.neutral}`} style={{ display: "block", marginTop: "8px" }}>
        {stats.fileCount !== "N/A" && `${stats.fileCount} files • `}{stats.usedPercentage.toFixed(4)}% of 25GB used
      </span>
    </div>
  );
}
