"use client";

import { useCart } from "@/context/CartContext";
import styles from "./CartDrawer.module.css";
import Image from "next/image";
import { useState } from "react";

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart, isCheckingOut, setIsCheckingOut } = useCart();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const [customerDetails, setCustomerDetails] = useState({ name: '', phone: '', address: '', pincode: '', city: '', state: '' });
  const [shippingOptions, setShippingOptions] = useState<any[]>([]);
  const [selectedShippingId, setSelectedShippingId] = useState<string>('');
  const [isFetchingRates, setIsFetchingRates] = useState(false);
  const [shippingError, setShippingError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const fetchShippingRates = async () => {
    if (!customerDetails.pincode || customerDetails.pincode.length !== 6) {
      setShippingError('Please enter a valid 6-digit PIN code');
      return;
    }
    
    setIsFetchingRates(true);
    setShippingError('');
    setShippingOptions([]);
    
    try {
      const response = await fetch('/api/shipping/rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pincode: customerDetails.pincode,
          totalWeight: 0.5,
          isCod: false
        })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setShippingOptions(data.options);
        if (data.options.length > 0) {
          setSelectedShippingId(data.options[0].id.toString());
        }
      } else {
        setShippingError(data.error || 'Delivery not available for this PIN code');
      }
    } catch (err) {
      setShippingError('Failed to fetch shipping rates. Please try again.');
    } finally {
      setIsFetchingRates(false);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const selectedShipping = shippingOptions.find(o => o.id.toString() === selectedShippingId);
      const shippingCost = selectedShipping ? selectedShipping.rate : 0;
      const finalTotalAmount = cartTotal + shippingCost;

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customerDetails,
          totalAmount: finalTotalAmount,
          shippingCost: shippingCost
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        // Format WhatsApp message
        const date = new Date();
        const dateStr = date.toLocaleDateString('en-IN');
        const timeStr = date.toLocaleTimeString('en-IN');
        
        let encodedMessage = "*NEW%20ORDER%20RECEIVED!*%0A%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%0A%0A";
        encodedMessage += "*CUSTOMER%20DETAILS*%0A";
        encodedMessage += "%E2%80%A2%20*Name:*%20" + encodeURIComponent(customerDetails.name) + "%0A";
        encodedMessage += "%E2%80%A2%20*Phone:*%20" + encodeURIComponent(customerDetails.phone) + "%0A";
        if (customerDetails.address) {
          encodedMessage += "%E2%80%A2%20*Address:*%20" + encodeURIComponent(customerDetails.address) + "%0A";
        }
        encodedMessage += "%0A*ORDER%20DETAILS*%0A";
        items.forEach(item => {
          encodedMessage += "%E2%9C%93%20" + encodeURIComponent(item.name) + "%20(x" + encodeURIComponent(item.quantity) + ")%20-%20%E2%82%B9" + encodeURIComponent((item.price * item.quantity).toFixed(2)) + "%0A";
        });
        encodedMessage += "%0A%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%E2%94%81%0A";
        encodedMessage += "*SUBTOTAL:*%20%E2%82%B9" + encodeURIComponent(cartTotal.toFixed(2)) + "%0A";
        encodedMessage += "*SHIPPING:*%20%E2%82%B9" + encodeURIComponent(shippingCost.toFixed(2)) + "%0A";
        encodedMessage += "*TOTAL%20BILL:*%20%E2%82%B9" + encodeURIComponent(finalTotalAmount.toFixed(2)) + "%0A";
        encodedMessage += "*Date:*%20" + encodeURIComponent(dateStr) + "%0A";
        encodedMessage += "*Time:*%20" + encodeURIComponent(timeStr) + "%0A";
        const whatsappUrl = `https://wa.me/919763405605?text=${encodedMessage}`;
        setWaUrl(whatsappUrl);
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        setOrderSuccess(true);
        clearCart();
        setTimeout(() => {
          setIsCartOpen(false);
          setOrderSuccess(false);
          setIsCheckingOut(false);
          setCustomerDetails({ name: '', phone: '', address: '', pincode: '', city: '', state: '' });
          setShippingOptions([]);
          setSelectedShippingId('');
          setWaUrl('');
        }, 5000); // Increased timeout to give them time to read or click the link
      } else {
        alert(data.error || 'Checkout failed. Please try again.');
      }
    } catch (err) {
      alert('An error occurred during checkout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Cart Button */}
      <button 
        className={styles.cartTrigger} 
        onClick={() => setIsCartOpen(true)}
        aria-label="Open cart"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
      </button>

      {/* Backdrop */}
      {isCartOpen && (
        <div className={styles.backdrop} onClick={() => setIsCartOpen(false)} />
      )}

      {/* Drawer */}
      <div className={`${styles.drawer} ${isCartOpen ? styles.open : ""}`}>
        <div className={styles.header}>
          <h2>{orderSuccess ? "Success" : isCheckingOut ? "Checkout" : `Your Cart (${totalItems})`}</h2>
          <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {orderSuccess ? (
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <h3>Order Confirmed!</h3>
            <p>Thank you for shopping with Rare Aura. We've prepared a WhatsApp message with your order details.</p>
            {waUrl && (
              <p style={{ fontSize: '14px', marginTop: '16px', color: 'rgba(255,255,255,0.7)' }}>
                If WhatsApp didn't open automatically, <br/>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', textDecoration: 'underline', fontWeight: 'bold' }}>click here to send it</a>.
              </p>
            )}
          </div>
        ) : isCheckingOut ? (
          <div className={styles.checkoutFormContainer}>
            <form onSubmit={handleCheckoutSubmit} className={styles.checkoutForm}>
              <div className={styles.formGroup}>
                <label>Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                  placeholder="e.g. Jane Doe"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Phone Number *</label>
                <input 
                  type="tel" 
                  required 
                  value={customerDetails.phone}
                  onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                  placeholder="e.g. +1 234 567 8900"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Shipping Address</label>
                <textarea 
                  rows={3}
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                  placeholder="Full delivery address"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>PIN Code *</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text" 
                    required 
                    value={customerDetails.pincode}
                    onChange={(e) => setCustomerDetails({...customerDetails, pincode: e.target.value})}
                    placeholder="e.g. 400001"
                    maxLength={6}
                    style={{ flex: 1 }}
                  />
                  <button type="button" onClick={fetchShippingRates} disabled={isFetchingRates} style={{ padding: '0 12px', background: '#333', color: 'white', border: 'none', borderRadius: '4px' }}>
                    {isFetchingRates ? 'Checking...' : 'Check'}
                  </button>
                </div>
                {shippingError && <p style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>{shippingError}</p>}
              </div>

              {shippingOptions.length > 0 && (
                <div className={styles.formGroup}>
                  <label>Shipping Method *</label>
                  <select 
                    value={selectedShippingId}
                    onChange={(e) => setSelectedShippingId(e.target.value)}
                    style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #333', background: '#1a1a1a', color: 'white', marginBottom: '16px' }}
                  >
                    {shippingOptions.map(opt => (
                      <option key={opt.id} value={opt.id.toString()}>
                        {opt.name} - ₹{opt.rate} (Est: {opt.estimatedDays} days)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* ── Order Summary Bill ── */}
              <div className={styles.checkoutSummary}>
                <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: "12px" }}>Order Summary</div>

                {/* Items breakdown */}
                {items.map(item => (
                  <div key={item.id} className={styles.summaryLine} style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                  </div>
                ))}

                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", margin: "12px 0" }} />

                {/* Subtotal */}
                <div className={styles.summaryLine}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                </div>

                {/* Shipping */}
                <div className={styles.summaryLine}>
                  <span>Shipping</span>
                  {selectedShippingId ? (
                    <span style={{ color: "#4ade80" }}>
                      ₹{(shippingOptions.find(o => o.id.toString() === selectedShippingId)?.rate || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  ) : (
                    <span style={{ color: "rgba(255,255,255,0.4)", fontStyle: "italic", fontSize: "12px" }}>Enter PIN to calculate</span>
                  )}
                </div>

                {/* Grand Total */}
                <div style={{ borderTop: "1px solid rgba(212,175,55,0.3)", margin: "12px 0 0 0", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, fontSize: "15px", color: "#f0e6d3" }}>Total Amount</span>
                  <span style={{ fontWeight: 800, fontSize: "18px", color: "#d4af37" }}>
                    ₹{(cartTotal + (selectedShippingId ? (shippingOptions.find(o => o.id.toString() === selectedShippingId)?.rate || 0) : 0)).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {!selectedShippingId && (
                  <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", margin: "6px 0 0 0", textAlign: "right" }}>* Shipping will be added after PIN check</p>
                )}
              </div>

              <div className={styles.checkoutActions}>
                <button 
                  type="button" 
                  className={styles.backBtn}
                  onClick={() => setIsCheckingOut(false)}
                  disabled={isSubmitting}
                >
                  Back to Cart
                </button>
                <button 
                  type="submit" 
                  className={styles.confirmBtn}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Confirm Order"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <>
            <div className={styles.itemsContainer}>
              {items.length === 0 ? (
                <div className={styles.emptyCart}>
                  <p>Your cart is empty.</p>
                  <button className={styles.continueBtn} onClick={() => setIsCartOpen(false)}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemImagePlaceholder} style={{ position: 'relative', overflow: 'hidden' }}>
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} sizes="80px" />
                      ) : (
                        <div className={styles.fallbackImg}>{item.name.charAt(0)}</div>
                      )}
                    </div>
                    <div className={styles.itemDetails}>
                      <h3>{item.name}</h3>
                      <p className={styles.price}>₹{item.price.toFixed(2)}</p>
                      
                      <div className={styles.quantityControls}>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                    </div>
                    <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.summaryLine}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <button className={styles.checkoutBtn} onClick={() => setIsCheckingOut(true)}>
                  Checkout • ₹{cartTotal.toFixed(2)}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
