import PageTransition from "@/components/PageTransition";
import styles from "../faq/page.module.css";

export default function PrivacyPage() {
  return (
    <PageTransition>
      <div className={styles.policyPage}>
        <div className={`container ${styles.policyContainer}`}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>✦ Legal ✦</p>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.subtitle}>Last updated: July 2026</p>
          </div>
          <div className={styles.faqList}>
            {[
              { q: "Information We Collect", a: "We collect your name, email address, phone number, and shipping address when you place an order. We also collect browsing data to improve your experience on our site." },
              { q: "How We Use Your Information", a: "Your information is used to process orders, send shipping updates, and (with your consent) send promotional offers. We never sell your data to third parties." },
              { q: "Data Security", a: "We use industry-standard SSL encryption to protect your personal information. Payment data is processed through secure, PCI-compliant payment gateways." },
              { q: "Cookies", a: "We use cookies to remember your preferences and improve site performance. You can disable cookies in your browser settings, though some features may not function properly." },
              { q: "Your Rights", a: "You have the right to access, correct, or delete your personal data at any time. Contact us at hello@rareaura.in to exercise these rights." },
              { q: "Contact Us", a: "For any privacy-related questions, email us at hello@rareaura.in or reach out via WhatsApp at +91 98765 43210." },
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
