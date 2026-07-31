import PageTransition from "@/components/PageTransition";
import styles from "../faq/page.module.css";

export default function ShippingPage() {
  return (
    <PageTransition>
      <div className={styles.policyPage}>
        <div className={`container ${styles.policyContainer}`}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>✦ Delivery ✦</p>
            <h1 className={styles.title}>Shipping Policy</h1>
            <p className={styles.subtitle}>Fast, safe delivery across India.</p>
          </div>
          <div className={styles.faqList}>
            {[
              { q: "Free Shipping", a: "Enjoy free standard shipping on all orders above ₹999. Orders below ₹999 carry a flat shipping fee of ₹79." },
              { q: "Processing Time", a: "All orders are processed and dispatched within 24–48 hours on business days (Monday–Saturday). Orders placed on Sundays or public holidays are processed the next business day." },
              { q: "Standard Delivery", a: "Standard delivery takes 3–7 business days depending on your location. Metro cities typically receive orders in 2–4 days." },
              { q: "Express Delivery", a: "Express delivery (1–2 business days) is available at an additional charge of ₹149. Available for select pin codes — enter your pin code at checkout to check availability." },
              { q: "Order Tracking", a: "Once your order is shipped, you will receive a tracking link via WhatsApp and email. You can track your order directly through our logistics partner's website." },
              { q: "Undelivered Orders", a: "If your order is returned to us due to an incorrect address or failed delivery attempt, we will contact you to arrange re-delivery. Re-delivery charges may apply." },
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
