import PageTransition from "@/components/PageTransition";
import styles from "../faq/page.module.css";

export default function RefundPage() {
  return (
    <PageTransition>
      <div className={styles.policyPage}>
        <div className={`container ${styles.policyContainer}`}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>✦ Returns & Refunds ✦</p>
            <h1 className={styles.title}>Refund Policy</h1>
            <p className={styles.subtitle}>Your satisfaction is our priority.</p>
          </div>
          <div className={styles.faqList}>
            {[
              { q: "Return Window", a: "You may return unused, undamaged items in their original packaging within 7 days of delivery. Items must be unworn and include all original tags." },
              { q: "How to Initiate a Return", a: "Contact us at hello@rareaura.in or WhatsApp us at +91 98765 43210 with your order number and reason for return. We will arrange a pickup at no cost to you." },
              { q: "Refund Processing", a: "Once we receive and inspect the returned item, your refund will be processed within 5–7 business days to your original payment method." },
              { q: "Damaged or Incorrect Items", a: "If you receive a damaged or incorrect item, please contact us within 48 hours of delivery with a photo. We will send a replacement at no cost." },
              { q: "Non-Returnable Items", a: "Customised or engraved pieces, items purchased during sale, and items showing signs of wear are not eligible for return." },
              { q: "Exchange Policy", a: "We are happy to exchange items for a different size or design within 7 days of delivery, subject to availability. Contact us to initiate an exchange." },
            ].map((item, i) => (
              <div key={i} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{item.q}</h3>
                <p className={styles.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
