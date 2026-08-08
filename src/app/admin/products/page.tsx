"use client";

import { FadeUp, StaggerContainer, StaggerItem, HoverCard } from "@/components/admin/ClientAnimator";
import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, PackageSearch, Check } from "lucide-react";
import styles from "../admin.module.css";
import productStyles from "./products.module.css";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string | null;
  images?: string | null; // JSON string from DB
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [isAddingNewCategory, setIsAddingNewCategory] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkCategory, setBulkCategory] = useState("");
  const [bulkProducts, setBulkProducts] = useState<{
    name: string;
    price: string;
    stock: string;
    images: string[];
  }[]>([{ name: "", price: "", stock: "", images: [] }]);
  const [formData, setFormData] = useState<{
    name: string;
    category: string;
    price: string;
    stock: string;
    images: string[];
  }>({
    name: "",
    category: "",
    price: "",
    stock: "",
    images: []
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      if (data.products) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
    setIsLoading(false);
  };

  const handleOpenModal = (product?: Product) => {
    setIsAddingNewCategory(false);
    if (product) {
      let parsedImages: string[] = [];
      if (product.images) {
        try { parsedImages = JSON.parse(product.images); } catch(e){}
      } else if (product.imageUrl) {
        parsedImages = [product.imageUrl];
      }

      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        stock: product.stock.toString(),
        images: parsedImages
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: "", category: "", price: "", stock: "", images: [] });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setIsAddingNewCategory(false);
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setIsUploading(true);
    try {
      const urls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const form = new FormData();
        form.append("file", files[i]);
        const res = await fetch("/api/admin/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        urls.push(data.url);
      }
      
      setFormData(prev => ({ ...prev, images: [...prev.images, ...urls] }));
      showToast(`${files.length} image(s) uploaded successfully!`);
    } catch (err: any) {
      console.error(err);
      showToast("Failed to upload image(s).");
    } finally {
      setIsUploading(false);
    }
  };

  const handleBulkFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setIsUploading(true);
    try {
      const urls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const form = new FormData();
        form.append("file", files[i]);
        const res = await fetch("/api/admin/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        urls.push(data.url);
      }
      
      setBulkProducts(prev => {
        const updated = [...prev];
        updated[index].images.push(...urls);
        return updated;
      });
      showToast(`${files.length} image(s) uploaded successfully!`);
    } catch (err: any) {
      console.error(err);
      showToast("Failed to upload image(s).");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // prevent double-submit
    setIsSubmitting(true);
    try {
      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        if (!res.ok) throw new Error("Update failed");
        showToast("Product updated successfully!");
      } else {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        if (!res.ok) throw new Error("Create failed");
        showToast("Product added successfully!");
      }
      handleCloseModal();
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      showToast("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkCategory || bulkCategory === "___add_new___") {
      showToast("Please select a valid category");
      return;
    }
    
    const validProducts = bulkProducts.filter(p => p.name.trim() !== "");
    if (validProducts.length === 0) {
      showToast("Please add at least one product with a name");
      return;
    }

    const payload = validProducts.map(p => ({
      ...p,
      category: bulkCategory,
      price: p.price || "0",
      stock: p.stock || "0"
    }));

    try {
      const res = await fetch("/api/products/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: payload })
      });
      if (!res.ok) throw new Error("Bulk upload failed");
      
      showToast(`${validProducts.length} products added successfully!`);
      setIsBulkModalOpen(false);
      setBulkProducts([{ name: "", price: "", stock: "", images: [] }]);
      setBulkCategory("");
      fetchProducts();
    } catch (error) {
      console.error("Error bulk adding:", error);
      showToast("Failed to upload products in bulk.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Delete failed");
      }
      fetchProducts();
      showToast("Product deleted successfully!");
    } catch (error: any) {
      console.error("Error deleting product:", error);
      showToast(error.message || "Failed to delete product.");
    }
  };

  return (
    <FadeUp delay={0.1} className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Products Management</h1>
        <div style={{ display: "flex", gap: "12px" }}>
          <button className={styles.secondaryBtn} onClick={() => setIsBulkModalOpen(true)}>
            <PackageSearch size={18} />
            Bulk Upload
          </button>
          <button className={styles.primaryBtn} onClick={() => handleOpenModal()}>
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </header>
      
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>All Products</h2>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5}>
                    <div className={styles.emptyState}>
                      <p>Loading products...</p>
                    </div>
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className={styles.emptyState}>
                      <PackageSearch size={48} className={styles.emptyStateIcon} />
                      <h3>No products found</h3>
                      <p>You haven't added any products yet. Click "Add Product" to get started.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td style={{ fontWeight: 500 }}>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <span className={`${styles.badge} ${product.stock > 10 ? styles.badgeDelivered : product.stock > 0 ? styles.badgeProcessing : styles.badgeShipped}`}>
                        {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                        <button className={styles.secondaryBtn} onClick={() => handleOpenModal(product)} style={{ padding: "6px 10px" }}>
                          <Edit2 size={14} />
                        </button>
                        <button className={styles.secondaryBtn} onClick={() => handleDelete(product.id)} style={{ padding: "6px 10px", color: "#ef4444", borderColor: "rgba(239, 68, 68, 0.2)" }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className={productStyles.modalOverlay} onClick={handleCloseModal}>
          <div className={productStyles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={productStyles.modalHeader}>
              <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              <button className={productStyles.closeBtn} onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className={productStyles.modalForm}>
              <div className={productStyles.formGroup}>
                <label>Product Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Kundan Pearl Set" />
              </div>
              <div className={productStyles.formGroup}>
                <label>Category</label>
                {!isAddingNewCategory ? (
                  <select 
                    required 
                    value={formData.category} 
                    onChange={e => {
                      if (e.target.value === '___add_new___') {
                        setIsAddingNewCategory(true);
                        setFormData({...formData, category: ''});
                      } else {
                        setFormData({...formData, category: e.target.value});
                      }
                    }}
                  >
                    <option value="" disabled>Select a category</option>
                    {Array.from(new Set([
                      "Necklaces", 
                      "Earrings", 
                      "Rings", 
                      "Bracelets", 
                      "Pendants", 
                      "Watches", 
                      ...products.map(p => p.category)
                    ])).filter(Boolean).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="___add_new___">+ Add New Category</option>
                  </select>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      required 
                      type="text" 
                      value={formData.category} 
                      onChange={e => setFormData({...formData, category: e.target.value})} 
                      placeholder="Enter new category" 
                      style={{ flex: 1 }}
                    />
                    <button 
                      type="button" 
                      className={styles.secondaryBtn} 
                      onClick={() => {
                        setIsAddingNewCategory(false);
                        setFormData({...formData, category: ''});
                      }}
                      style={{ padding: '0 12px' }}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              <div className={productStyles.formRow}>
                <div className={productStyles.formGroup}>
                  <label>Price (₹)</label>
                  <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="0.00" />
                </div>
                <div className={productStyles.formGroup}>
                  <label>Stock</label>
                  <input required type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} placeholder="0" />
                </div>
              </div>
              <div className={productStyles.formGroup}>
                <label>
                  Product Images
                  <span style={{ fontSize: "11px", color: "#8c8375", fontWeight: "normal", marginLeft: "8px" }}>
                    (Recommended: 800x1000px portrait)
                  </span>
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px" }}>
                  {formData.images.map((url, idx) => (
                    <div key={idx} style={{ position: "relative", width: "80px", height: "100px", background: "rgba(255,255,255,0.05)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt={`Preview ${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                        style={{ position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "20px", height: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" }}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                  
                  <div style={{ position: "relative", width: "80px", height: "100px", border: "1px dashed rgba(255,255,255,0.2)", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <span style={{ fontSize: "24px", color: "rgba(255,255,255,0.3)" }}>+</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple
                      onChange={handleFileUpload}
                      style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }}
                      disabled={isUploading}
                    />
                  </div>
                </div>
                {isUploading && <p style={{ fontSize: "12px", color: "#d4af37", marginTop: "8px" }}>Uploading image...</p>}
                
                <div style={{ marginTop: "12px" }}>
                  <input type="text" onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const val = e.currentTarget.value;
                      if (val) {
                        setFormData(prev => ({ ...prev, images: [...prev.images, val] }));
                        e.currentTarget.value = "";
                      }
                    }
                  }} placeholder="Or paste image URL and press Enter" style={{ padding: "8px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.06)", color: "#c8b99a", fontSize: "12px", width: "100%" }} />
                </div>
              </div>
              <div className={productStyles.modalFooter}>
                <button type="button" onClick={handleCloseModal} className={styles.secondaryBtn} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className={styles.primaryBtn} disabled={isSubmitting || isUploading}>
                  {isSubmitting ? (editingProduct ? "Saving..." : "Creating...") : (editingProduct ? "Save Changes" : "Create Product")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isBulkModalOpen && (
        <div className={productStyles.modalOverlay} onClick={() => setIsBulkModalOpen(false)}>
          <div className={productStyles.modalContent} style={{ maxWidth: "800px" }} onClick={e => e.stopPropagation()}>
            <div className={productStyles.modalHeader}>
              <h2>Bulk Upload Products</h2>
              <button className={productStyles.closeBtn} onClick={() => setIsBulkModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleBulkSubmit} className={productStyles.modalForm}>
              <div className={productStyles.formGroup}>
                <label>Select Category for all new products</label>
                {!isAddingNewCategory ? (
                  <select 
                    required 
                    value={bulkCategory} 
                    onChange={e => {
                      if (e.target.value === '___add_new___') {
                        setIsAddingNewCategory(true);
                        setBulkCategory('');
                      } else {
                        setBulkCategory(e.target.value);
                      }
                    }}
                  >
                    <option value="" disabled>Select a category</option>
                    {Array.from(new Set([
                      "Necklaces", "Earrings", "Rings", "Bracelets", "Pendants", "Watches", 
                      ...products.map(p => p.category)
                    ])).filter(Boolean).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="___add_new___">+ Add New Category</option>
                  </select>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      required 
                      type="text" 
                      value={bulkCategory} 
                      onChange={e => setBulkCategory(e.target.value)} 
                      placeholder="Enter new category" 
                      style={{ flex: 1 }}
                    />
                    <button 
                      type="button" 
                      className={styles.secondaryBtn} 
                      onClick={() => {
                        setIsAddingNewCategory(false);
                        setBulkCategory('');
                      }}
                      style={{ padding: '0 12px' }}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", margin: "16px 0" }}></div>

              <div style={{ maxHeight: "400px", overflowY: "auto", paddingRight: "10px", display: "flex", flexDirection: "column", gap: "24px" }}>
                {bulkProducts.map((prod, idx) => (
                  <div key={idx} style={{ background: "rgba(255,255,255,0.02)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                      <h4 style={{ margin: 0, color: "#d4af37", fontSize: "14px", fontFamily: "var(--font-inter)" }}>Product #{idx + 1}</h4>
                      {bulkProducts.length > 1 && (
                        <button type="button" onClick={() => setBulkProducts(prev => prev.filter((_, i) => i !== idx))} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "12px" }}>Remove</button>
                      )}
                    </div>
                    
                    <div className={productStyles.formRow} style={{ gap: "12px", marginBottom: "12px" }}>
                      <div className={productStyles.formGroup} style={{ flex: 2 }}>
                        <input required type="text" value={prod.name} onChange={e => {
                          const updated = [...bulkProducts];
                          updated[idx].name = e.target.value;
                          setBulkProducts(updated);
                        }} placeholder="Product Name" />
                      </div>
                      <div className={productStyles.formGroup} style={{ flex: 1 }}>
                        <input required type="number" step="0.01" value={prod.price} onChange={e => {
                          const updated = [...bulkProducts];
                          updated[idx].price = e.target.value;
                          setBulkProducts(updated);
                        }} placeholder="Price (₹)" />
                      </div>
                      <div className={productStyles.formGroup} style={{ flex: 1 }}>
                        <input required type="number" value={prod.stock} onChange={e => {
                          const updated = [...bulkProducts];
                          updated[idx].stock = e.target.value;
                          setBulkProducts(updated);
                        }} placeholder="Stock" />
                      </div>
                    </div>
                    
                    <div className={productStyles.formGroup}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {prod.images.map((url, imgIdx) => (
                          <div key={imgIdx} style={{ position: "relative", width: "40px", height: "50px", background: "rgba(255,255,255,0.05)", borderRadius: "4px", overflow: "hidden" }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={url} alt={`Preview ${imgIdx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = [...bulkProducts];
                                updated[idx].images = updated[idx].images.filter((_, i) => i !== imgIdx);
                                setBulkProducts(updated);
                              }}
                              style={{ position: "absolute", top: 0, right: 0, background: "rgba(0,0,0,0.6)", color: "white", border: "none", width: "16px", height: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px" }}
                            >
                              &times;
                            </button>
                          </div>
                        ))}
                        
                        <div style={{ position: "relative", width: "40px", height: "50px", border: "1px dashed rgba(255,255,255,0.2)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                          <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.3)" }}>+</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            multiple
                            onChange={(e) => handleBulkFileUpload(e, idx)}
                            style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }}
                            disabled={isUploading}
                          />
                        </div>
                        
                        <div style={{ flex: 1, minWidth: "200px" }}>
                           <input type="text" onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              const val = e.currentTarget.value;
                              if (val) {
                                const updated = [...bulkProducts];
                                updated[idx].images.push(val);
                                setBulkProducts(updated);
                                e.currentTarget.value = "";
                              }
                            }
                          }} placeholder="Paste image URL and press Enter" style={{ padding: "8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.06)", color: "#c8b99a", fontSize: "12px", width: "100%", height: "100%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: "12px" }}>
                <button type="button" onClick={() => setBulkProducts(prev => [...prev, { name: "", price: "", stock: "", images: [] }])} style={{ background: "rgba(255,255,255,0.05)", border: "1px dashed rgba(255,255,255,0.2)", color: "#c8b99a", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontFamily: "var(--font-inter)", transition: "all 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"} onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}>
                  + Add Another Product Row
                </button>
              </div>

              <div className={productStyles.modalFooter} style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px" }}>
                <button type="button" onClick={() => setIsBulkModalOpen(false)} className={styles.secondaryBtn}>Cancel</button>
                <button type="submit" className={styles.primaryBtn} disabled={isUploading}>Save All Products</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className={styles.toast}>
          <Check size={16} />
          {toast}
        </div>
      )}
    </FadeUp>
  );
}

