import PageTransition from "@/components/PageTransition";
import styles from "../faq/page.module.css";

export default function TermsPage() {
  return (
    <PageTransition>
      <div className={styles.policyPage}>
        <div className={`container ${styles.policyContainer}`}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>✦ Legal ✦</p>
            <h1 className={styles.title}>Terms of Service</h1>
            <p className={styles.subtitle}>Last updated: July 2026</p>
          </div>
          <div className={styles.faqList}>
            {[
              { q: "Acceptance of Terms", a: "By accessing or purchasing from Rare Aura, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website." },
              { q: "Products and Pricing", a: "We reserve the right to modify prices, discontinue products, or update product descriptions at any time. All prices are in Indian Rupees (₹) and inclusive of applicable taxes." },
              { q: "Order Acceptance", a: "We reserve the right to refuse or cancel orders at our discretion. You will be notified and fully refunded in the event of a cancellation." },
              { q: "Intellectual Property", a: "All content on this site — including images, text, logos, and designs — is owned by Rare Aura and protected by copyright law. Unauthorized use is prohibited." },
              { q: "Limitation of Liability", a: "Rare Aura is not liable for any indirect, incidental, or consequential damages arising from the use of our products or website beyond the value of the order placed." },
              { q: "Governing Law", a: "These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra." },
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
