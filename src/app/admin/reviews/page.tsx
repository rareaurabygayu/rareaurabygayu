"use client";

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useState, useEffect, useRef } from "react";
import { Plus, Edit2, Trash2, Star, MessageSquare, X, Check, Upload, ImageIcon } from "lucide-react";
import Image from "next/image";
import styles from "../admin.module.css";

type Review = {
  id: string;
  name: string;
  text: string;
  image: string | null;
  rating: number;
  createdAt: string;
};

const emptyForm = { name: "", text: "", image: "", rating: 5 };

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const fetchReviews = () => {
    setIsLoading(true);
    fetch("/api/admin/reviews")
      .then((r) => r.json())
      .then((data) => setReviews(data.reviews ?? []))
      .catch(console.error)
      .finally(() => setIsLoading(false));
  };

  useEffect(() => { fetchReviews(); }, []);

  const openAdd = () => {
    setEditingReview(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEdit = (r: Review) => {
    setEditingReview(r);
    setForm({ name: r.name, text: r.text, image: r.image ?? "", rating: r.rating });
    setIsModalOpen(true);
  };

  const closeModal = () => { setIsModalOpen(false); setEditingReview(null); setForm(emptyForm); };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setForm(prev => ({ ...prev, image: data.url }));
      showToast("Image uploaded!");
    } catch (err: any) {
      showToast("Upload failed: " + err.message);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setIsSubmitting(true);
    try {
      const body = { ...form, id: editingReview?.id };
      const res = await fetch("/api/admin/reviews", {
        method: editingReview ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed");
      showToast(editingReview ? "Review updated!" : "Review added!");
      closeModal();
      fetchReviews();
    } catch {
      showToast("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await fetch(`/api/admin/reviews?id=${id}`, { method: "DELETE" });
      showToast("Review deleted.");
      fetchReviews();
    } catch {
      showToast("Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <FadeUp delay={0.1} className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Reviews Management</h1>
        <button className={styles.primaryBtn} onClick={openAdd}>
          <Plus size={16} /> Add Review
        </button>
      </header>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Customer Reviews ({reviews.length})</h2>
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
            These reviews are displayed on your homepage
          </span>
        </div>

        {isLoading ? (
          <div className={styles.emptyState}><p>Loading reviews...</p></div>
        ) : reviews.length === 0 ? (
          <div className={styles.emptyState}>
            <MessageSquare size={40} className={styles.emptyStateIcon} />
            <h3>No reviews yet</h3>
            <p>Add your first customer review to display it on the homepage.</p>
            <button className={styles.primaryBtn} style={{ marginTop: "16px" }} onClick={openAdd}>
              <Plus size={16} /> Add Review
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
            {reviews.map((review) => (
              <div key={review.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  {review.image ? (
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                      <Image src={review.image} alt={review.name} fill style={{ objectFit: "cover" }} unoptimized />
                    </div>
                  ) : (
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#d4af37", fontWeight: 700, fontSize: "18px" }}>
                      {review.name[0]}
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: "#f0e6d3", fontSize: "15px" }}>{review.name}</div>
                    <div style={{ display: "flex", gap: "2px", marginTop: "3px" }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} fill={i < review.rating ? "#d4af37" : "transparent"} color="#d4af37" />
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button onClick={() => openEdit(review)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "6px 10px", color: "#f0e6d3", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px" }}>
                      <Edit2 size={13} /> Edit
                    </button>
                    <button onClick={() => handleDelete(review.id)} disabled={deletingId === review.id} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "6px", padding: "6px 10px", color: "#ef4444", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px" }}>
                      <Trash2 size={13} /> {deletingId === review.id ? "..." : "Delete"}
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.6", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px" }}>{review.text}</p>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>{new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ background: "#130d21", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "32px", width: "100%", maxWidth: "520px", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ margin: 0, color: "#f0e6d3", fontSize: "20px" }}>{editingReview ? "Edit Review" : "Add Review"}</h2>
              <button onClick={closeModal} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: "4px" }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Name */}
              <div>
                <label style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Customer Name *</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. ANANYA" required style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "10px 14px", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
              </div>

              {/* Review Text */}
              <div>
                <label style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Review Text *</label>
                <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="Enter the customer review..." required rows={4} style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "10px 14px", color: "#fff", fontSize: "14px", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </div>

              {/* Image Upload */}
              <div>
                <label style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>Product / Review Image <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
                <p style={{ margin: "0 0 10px 0", fontSize: "11px", color: "rgba(212,175,55,0.7)", display: "flex", alignItems: "center", gap: "5px" }}>
                  <span style={{ fontSize: "13px" }}>💡</span> Recommended: <strong>800 × 800 px</strong> or square (1:1), JPG/PNG/WebP, max 5 MB
                </p>

                {/* Preview */}
                {form.image && (
                  <div style={{ position: "relative", width: "100%", height: "160px", borderRadius: "8px", overflow: "hidden", marginBottom: "10px", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <Image src={form.image} alt="Preview" fill style={{ objectFit: "cover" }} unoptimized />
                    <button type="button" onClick={() => setForm(prev => ({ ...prev, image: "" }))} style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(0,0,0,0.6)", border: "none", borderRadius: "50%", width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff" }}>
                      <X size={14} />
                    </button>
                  </div>
                )}

                {/* Upload button */}
                <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" style={{ display: "none" }} onChange={handleImageUpload} />
                <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isUploading} style={{ width: "100%", background: "rgba(212,175,55,0.08)", border: "1px dashed rgba(212,175,55,0.4)", borderRadius: "8px", padding: "12px", color: "#d4af37", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px", fontWeight: 500 }}>
                  {isUploading ? (<><div style={{ width: "16px", height: "16px", border: "2px solid #d4af37", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Uploading...</>) : (<><Upload size={16} /> {form.image ? "Change Image" : "Upload Image"}</>)}
                </button>

                {/* OR paste URL */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "10px 0" }}>
                  <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>OR</span>
                  <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
                </div>
                <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Paste image URL..." style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "10px 14px", color: "#fff", fontSize: "13px", outline: "none", boxSizing: "border-box" }} />
              </div>

              {/* Rating */}
              <div>
                <label style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "8px" }}>Star Rating</label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[1,2,3,4,5].map((star) => (
                    <button key={star} type="button" onClick={() => setForm({ ...form, rating: star })} style={{ background: "none", border: "none", cursor: "pointer", padding: "2px" }}>
                      <Star size={26} fill={star <= form.rating ? "#d4af37" : "transparent"} color="#d4af37" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                <button type="button" onClick={closeModal} className={styles.secondaryBtn} style={{ flex: 1 }}>Cancel</button>
                <button type="submit" disabled={isSubmitting || isUploading} className={styles.primaryBtn} style={{ flex: 1 }}>
                  {isSubmitting ? "Saving..." : editingReview ? (<><Check size={15} /> Update</>) : (<><Plus size={15} /> Add Review</>)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Spinner keyframe injected inline */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {/* Toast */}
      {toast && <div className={styles.toast}><Check size={16} /> {toast}</div>}
    </FadeUp>
  );
}

