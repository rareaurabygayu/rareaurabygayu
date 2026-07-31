"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { useScrollReveal, fadeUp, fadeLeft, scaleUp, staggerContainer, staggerItem } from "@/hooks/useScrollReveal";
import styles from "./page.module.css";

export default function AboutPage() {
  const hero = useScrollReveal();
  const image = useScrollReveal();
  const grid = useScrollReveal();
  const story = useScrollReveal();
  const stats = useScrollReveal();

  return (
    <PageTransition>
      <div className={styles.aboutPage}>
        <div className={`container ${styles.aboutContainer}`}>

          {/* Hero heading */}
          <motion.div
            ref={hero.ref}
            className={styles.heroSection}
            variants={fadeUp}
            initial="hidden"
            animate={hero.inView ? "visible" : "hidden"}
          >
            <p className={styles.eyebrow}>✦ Our Story ✦</p>
            <h1 className={styles.title}>About Rare Aura</h1>
            <p className={styles.subtitle}>
              Born from a passion for timeless beauty and accessible luxury.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            ref={image.ref}
            className={styles.imageWrapper}
            variants={scaleUp}
            initial="hidden"
            animate={image.inView ? "visible" : "hidden"}
          >
            <Image
              src="/pearl-necklace.png"
              alt="Rare Aura Jewelry Collection"
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              style={{ objectFit: "cover" }}
              priority
            />
            <div className={styles.imageOverlay} />
          </motion.div>

          {/* Story cards — stagger */}
          <motion.div
            ref={grid.ref}
            className={styles.storyGrid}
            variants={staggerContainer(0.15, 0.05)}
            initial="hidden"
            animate={grid.inView ? "visible" : "hidden"}
          >
            {[
              { icon: "💎", title: "Our Mission", text: "To make premium, anti-tarnish jewellery accessible to every woman — pieces that shine as brightly as she does, for years to come." },
              { icon: "✨", title: "Our Craft", text: "Every piece in our collection is handcrafted with precision. From deep oceans to skilled artisans, each jewel tells a story of timeless elegance." },
              { icon: "🫶", title: "Our Promise", text: "Anti-tarnish guarantee. Hypoallergenic materials. Free gift wrapping. We stand behind every piece we create — 100% satisfaction guaranteed." },
            ].map(({ icon, title, text }) => (
              <motion.div key={title} className={styles.storyCard} variants={staggerItem}>
                <span className={styles.storyIcon}>{icon}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Story text */}
          <motion.div
            ref={story.ref}
            className={styles.textContent}
            variants={fadeLeft}
            initial="hidden"
            animate={story.inView ? "visible" : "hidden"}
          >
            <p className={styles.paragraph}>
              Welcome to Rare Aura — your ultimate destination for exquisite pearl jewellery. We are passionate about bringing you the finest selection of pearls, carefully curated for their luster, shape, and unique beauty.
            </p>
            <p className={styles.paragraph}>
              Our journey began with a simple belief: every pearl tells a story. From the deep oceans to skilled artisans, each piece in our collection is a testament to timeless elegance and craftsmanship.
            </p>
            <p className={styles.paragraph}>
              Whether you&apos;re looking for a classic strand of pearls for a special occasion, or contemporary designs for everyday wear, we strive to offer pieces that resonate with your personal style.
            </p>
            <p className={styles.highlight}>
              Thank you for choosing Rare Aura. We are honoured to be part of your precious moments. ✦
            </p>
          </motion.div>

          {/* Stats row — stagger */}
          <motion.div
            ref={stats.ref}
            className={styles.statsRow}
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate={stats.inView ? "visible" : "hidden"}
          >
            {[
              { num: "10,000+", label: "Happy Customers" },
              { num: "500+", label: "Unique Designs" },
              { num: "100%", label: "Anti-Tarnish" },
              { num: "4.9★", label: "Average Rating" },
            ].map(({ num, label }) => (
              <motion.div key={label} className={styles.stat} variants={staggerItem}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}
