"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { useScrollReveal, fadeUp, staggerContainer, staggerItem } from "@/hooks/useScrollReveal";
import styles from "./page.module.css";

const faqs = [
  {
    q: "What makes Rare Aura jewelry anti-tarnish?",
    a: "All our pieces are coated with a special anti-tarnish layer that protects the metal from oxidation, moisture, and everyday wear. This keeps your jewelry shining for years without turning green or losing its color.",
  },
  {
    q: "Is the jewelry hypoallergenic?",
    a: "Yes! Every piece is nickel-free and hypoallergenic, making them safe for sensitive skin. We use high-quality materials including 18K gold-plated brass and 925 sterling silver components.",
  },
  {
    q: "How should I care for my jewelry?",
    a: "Store in the pouch provided, away from perfume and water. Wipe gently with a soft cloth after wear. Avoid contact with harsh chemicals, swimming pools, and saltwater.",
  },
  {
    q: "What is your return/exchange policy?",
    a: "We offer a 7-day return policy for unused items in original packaging. If you receive a damaged or incorrect item, we'll replace it at no additional cost. See our Refund Policy for full details.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 3–7 business days across India. Express delivery (1–2 days) is available for select pin codes. Orders are dispatched within 24–48 hours.",
  },
  {
    q: "Do you offer gift wrapping?",
    a: "Yes! Free gift wrapping is available on all orders above ₹1,499. Your order will arrive beautifully packaged and ready to gift.",
  },
  {
    q: "Can I track my order?",
    a: "Absolutely. Once your order is shipped, you'll receive a tracking link via WhatsApp and email. You can also contact us directly for updates.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, we ship within India only. International shipping is coming soon — follow us on Instagram @RareAura for updates!",
  },
];

export default function FAQPage() {
  const header = useScrollReveal();
  const faqList = useScrollReveal();

  return (
    <PageTransition>
      <div className={styles.policyPage}>
        <div className={`container ${styles.policyContainer}`}>
          <motion.div
            ref={header.ref}
            className={styles.header}
            variants={fadeUp}
            initial="hidden"
            animate={header.inView ? "visible" : "hidden"}
          >
            <p className={styles.eyebrow}>✦ Help Centre ✦</p>
            <h1 className={styles.title}>Frequently Asked Questions</h1>
            <p className={styles.subtitle}>Everything you need to know about Rare Aura.</p>
          </motion.div>
          <motion.div
            ref={faqList.ref}
            className={styles.faqList}
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate={faqList.inView ? "visible" : "hidden"}
          >
            {faqs.map((faq, i) => (
              <motion.div key={i} className={styles.faqItem} variants={staggerItem}>
                <h3 className={styles.faqQ}>{faq.q}</h3>
                <p className={styles.faqA}>{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
