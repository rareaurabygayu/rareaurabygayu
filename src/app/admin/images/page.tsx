"use client";

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Upload, Check } from "lucide-react";
import styles from "./images.module.css";
import adminStyles from "../admin.module.css";

type SiteImageRecord = {
  id: string;
  key: string;
  url: string;
  label: string;
  updatedAt: string;
};

type GroupedImages = Record<string, SiteImageRecord[]>;

const SECTION_ORDER = ["logo", "hero", "featured", "antitarnish", "category", "watchbuy"];
const SECTION_META: Record<string, { label: string; size: string }> = {
  logo:        { label: "Logo", size: "320x100px (PNG, transparent)" },
  hero:        { label: "Hero Section", size: "1920x1080px (landscape banner)" },
  featured:    { label: "Featured Products (Homepage Marquee)", size: "800x800px (square)" },
  antitarnish: { label: "Anti-Tarnish Carousel", size: "800x800px (square)" },
  category:    { label: "Shop by Category", size: "800x1000px (portrait)" },
  watchbuy:    { label: "Watch & Buy — Fallback Reels", size: "1080x1920px (vertical)" },
};

// ── Individual Image Card ────────────────────────────────────────────────────
function ImageCard({
  record,
  recommendedSize,
  onSaved,
}: {
  record: SiteImageRecord;
  recommendedSize: string;
  onSaved: (key: string, url: string) => void;
}) {
  const [urlInput, setUrlInput] = useState(record.url);
  const [preview, setPreview] = useState(record.url);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Keep in sync when parent refreshes
  useEffect(() => {
    setUrlInput(record.url);
    setPreview(record.url);
  }, [record.url]);

  // ── File upload ─────────────────────────────────────────────────
  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Instant local preview
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    setSaving(true);
    setStatus("idle");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      await saveUrl(data.url);
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
      setPreview(record.url); // revert preview
    } finally {
      setSaving(false);
      // reset so same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  // ── URL save ────────────────────────────────────────────────────
  async function saveUrl(url: string) {
    setSaving(true);
    setStatus("idle");
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/site-images", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: record.key, url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      setPreview(url);
      setUrlInput(url);
      setStatus("saved");
      onSaved(record.key, url);
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className={`${styles.imageCard} ${saving ? styles.saving : ""} ${
        status === "saved" ? styles.saved : ""
      }`}
    >
      {/* Preview — click to open file picker */}
      <div
        className={styles.previewWrapper}
        onClick={() => fileInputRef.current?.click()}
        title="Click to upload a new image"
      >
        <Image
          src={preview}
          alt={record.label}
          fill
          style={{ objectFit: "cover" }}
          unoptimized
          onError={() => setPreview("/pearl-necklace.png")}
        />
        <div className={styles.previewOverlay}>
          <div className={styles.uploadIcon}>
            <Upload size={20} />
          </div>
          <span className={styles.uploadHint}>Click to upload</span>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className={styles.hiddenInput}
          onChange={handleFileChange}
        />
      </div>

      {/* Card body */}
      <div className={styles.cardBody}>
        <p className={styles.cardLabel}>
          {record.label}
          <span className={styles.recommendedSize}>Recommended: {recommendedSize}</span>
        </p>

        <div className={styles.urlRow}>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste image URL or upload above"
            className={styles.urlInput}
            onKeyDown={(e) => e.key === "Enter" && saveUrl(urlInput)}
          />
          <button
            className={styles.saveBtn}
            onClick={() => saveUrl(urlInput)}
            disabled={saving}
          >
            {saving ? "…" : "Save"}
          </button>
        </div>

        {status === "saved" && (
          <p className={styles.successMsg}>
            <Check size={13} /> Saved successfully
          </p>
        )}
        {status === "error" && (
          <p className={styles.errorMsg}>⚠ {errorMsg}</p>
        )}
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function AdminImagesPage() {
  const [grouped, setGrouped] = useState<GroupedImages>({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/admin/site-images")
      .then((r) => r.json())
      .then((data) => {
        setGrouped(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleSaved(key: string, url: string) {
    setGrouped((prev) => {
      const next = { ...prev };
      for (const section of Object.keys(next)) {
        next[section] = next[section].map((img) =>
          img.key === key ? { ...img, url } : img
        );
      }
      return next;
    });
    setToast("✓ Image updated — live on the site!");
    setTimeout(() => setToast(""), 3000);
  }

  if (loading) {
    return (
      <div className={adminStyles.dashboard}>
        <header className={adminStyles.header}>
          <h1>Image Manager</h1>
        </header>
        <p style={{ color: "rgba(255,255,255,0.5)" }}>Loading image slots…</p>
        <div className={styles.imageGrid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <FadeUp delay={0.1} className={adminStyles.dashboard}>
      <header className={adminStyles.header}>
        <div>
          <h1>Image Manager</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "8px", fontSize: "14px" }}>
            Upload or paste a URL to replace any image on the website. Changes go
            live instantly.
          </p>
        </div>
      </header>

      {SECTION_ORDER.map((section) => {
        const records = grouped[section];
        if (!records || records.length === 0) return null;
        const meta = SECTION_META[section] || { label: section, size: "Any size" };
        return (
          <div key={section} className={styles.sectionGroup}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionLabel}>{meta.label}</p>
            </div>
            <div className={styles.imageGrid}>
              {records.map((img) => (
                <ImageCard key={img.key} record={img} recommendedSize={meta.size} onSaved={handleSaved} />
              ))}
            </div>
          </div>
        );
      })}

      {toast && <div className={styles.toast}>{toast}</div>}
    </FadeUp>
  );
}

