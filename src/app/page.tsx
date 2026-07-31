"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useAnimation, Variants } from "framer-motion";
import Link from "next/link";
import AntiTarnishSection from "@/components/AntiTarnishSection";
import ShopByCategory from "@/components/ShopByCategory";
import WatchAndBuy from "@/components/WatchAndBuy";
import ReviewsSection from "@/components/ReviewsSection";
import PageTransition from "@/components/PageTransition";
import LeadCatcher from "@/components/LeadCatcher";
import ScrollReveal from "@/components/ScrollReveal";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

// Static fallbacks — used when the DB hasn't been seeded or API is unavailable
const FEATURED_DEFAULTS = [
  { id: 1, title: "Classic Pearl Necklace",       price: "₹999", image: "/pearl-necklace.png",  category: "Necklaces"   },
  { id: 2, title: "Elegant Drop Earrings",         price: "₹1,299", image: "/drop-earrings.png",   category: "Earrings"    },
  { id: 3, title: "Vintage Pearl Bracelet",        price: "₹1,899", image: "/pearl-bracelet.png",  category: "Bracelets"   },
  { id: 4, title: "Royal Kundan Set",              price: "₹4,999", image: "/kundan-set.png",       category: "Value Sets"  },
  { id: 5, title: "Dainty 18K Beaded Necklace",   price: "₹799",   image: "/pearl-necklace.png",  category: "Necklaces"   },
  { id: 6, title: "Classic Gold Chain",            price: "₹899",   image: "/pearl-bracelet.png",  category: "Necklaces"   },
  { id: 7, title: "Adjustable Golden Heart Ring",  price: "₹799",   image: "/drop-earrings.png",   category: "Rings"       },
  { id: 8, title: "Ocean Pearl Drop Earrings",     price: "₹1,499", image: "/drop-earrings.png",   category: "Earrings"    },
];

/* ── Entrance variants ─────────────────────────────────────────── */
const curtainVariants: Variants = {
  hidden:  { opacity: 1 },
  visible: { opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } },
};

const heroVariants: Variants = {
  hidden: { opacity: 0, scale: 1.05, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const heroContentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.15, 
      delayChildren: 0.3 
    } 
  },
};

const textItemVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  },
};

const heroImageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, rotate: -4, filter: "blur(15px)", y: 40 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0, 
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", damping: 22, stiffness: 80, mass: 1, delay: 0.5 } 
  },
};

const makeSectionVariant = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay } },
});

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [showCurtain, setShowCurtain] = useState(true);
  
  // Declarative animation states for correct variant propagation
  const [curtainState, setCurtainState] = useState("hidden");
  const [heroState, setHeroState] = useState("hidden");
  
  const { addToCart } = useCart();

  // ── Dynamic images from DB ────────────────────────────────────
  const [heroImage, setHeroImage] = useState("/kundan-set.png");
  const [featuredProducts, setFeaturedProducts] = useState(FEATURED_DEFAULTS);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [prodRes, imgRes] = await Promise.all([
          fetch("/api/products", { cache: "no-store" }),
          fetch("/api/site-images", { cache: "no-store" })
        ]);

        let imgs: Record<string, string> = {};
        if (imgRes.ok) imgs = await imgRes.json();
        
        if (imgs.hero_main) setHeroImage(imgs.hero_main);

        let prods = [];
        if (prodRes.ok) {
          const prodData = await prodRes.json();
          prods = prodData.products || [];
        }

        if (prods.length > 0) {
          const mapped = prods.slice(0, 8).map((p: any, i: number) => {
            const key = `featured_${i + 1}`;
            // Prioritize the actual product's image if it exists and isn't just a placeholder
            let image = p.imageUrl && p.imageUrl !== "/placeholder.png" 
              ? p.imageUrl 
              : (imgs[key] || "/placeholder.png");

            return {
              id: p.id,
              title: p.name,
              price: `₹${p.price.toLocaleString()}`,
              image,
              category: p.category
            };
          });
          setFeaturedProducts(mapped);
        } else {
          setFeaturedProducts((prev) =>
            prev.map((p, i) => {
              const key = `featured_${i + 1}`;
              return imgs[key] && !p.image.startsWith("http") ? { ...p, image: imgs[key] } : p;
            })
          );
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    let t1: NodeJS.Timeout, t2: NodeJS.Timeout, t3: NodeJS.Timeout;
    
    const enter = () => {
      setEntered(true);
      setCurtainState("visible"); // triggers fade out
      
      t1 = setTimeout(() => setShowCurtain(false), 1100);
      t2 = setTimeout(() => setHeroState("visible"), 600);
      t3 = setTimeout(() => setShowLead(true), 10000);
    };

    if (sessionStorage.getItem("rareAuraReady") === "1") {
      window.scrollTo({ top: 0, behavior: "instant" });
      setShowCurtain(false);
      setEntered(true);
      t2 = setTimeout(() => setHeroState("visible"), 50);
      t3 = setTimeout(() => setShowLead(true), 10000);
    } else {
      window.addEventListener("rareAuraReady", enter);
    }
    
    return () => {
      window.removeEventListener("rareAuraReady", enter);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <>
      <PageTransition>
      {/* ── Curtain overlay — unmounts after fade-out ── */}
      {showCurtain && (
        <motion.div
          variants={curtainVariants}
          initial="hidden"
          animate={curtainState}
          style={{
            position: "fixed",
            inset: 0,
            background: "linear-gradient(160deg, #0e0518 0%, #1a0b2e 100%)",
            zIndex: 8000,
            pointerEvents: entered ? "none" : "all",
          }}
        />
      )}

      <div className={styles.page}>
        {/* ── HERO ── */}
        <motion.section
          className={styles.hero}
          variants={heroVariants}
          initial="hidden"
          animate={heroState}
        >
          <div className={`container ${styles.heroContainer}`}>
            <motion.div
              className={styles.heroContent}
              variants={heroContentVariants}
            >
              <motion.span
                variants={textItemVariants}
                style={{
                  display: "block",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  color: "#d4af37",
                  marginBottom: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                }}
              >
                ✦ Premium Anti-Tarnish Jewellery ✦
              </motion.span>
              <motion.h2 variants={textItemVariants}>Timeless Elegance</motion.h2>
              <motion.p variants={textItemVariants}>Discover our exquisite collection of pearls and fine jewelry.</motion.p>
              <motion.div variants={textItemVariants}>
                <Link href="/collections" className={styles.primaryButton}>Shop Now</Link>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroImageWrapper}
              variants={heroImageVariants}
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1.5 }}
              >
                <Image
                  src={heroImage}
                  alt="Exquisite Jewelry"
                  width={500}
                  height={500}
                  className={styles.heroImage}
                  priority
                  unoptimized
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* ── FEATURED PRODUCTS ── */}
        <ScrollReveal delay={0.1}>
          <section 
            className={`container ${styles.featuredSection}`}
            onMouseMove={handleMouseMove}
            style={{
              '--mouse-x': `${mousePos.x}px`,
              '--mouse-y': `${mousePos.y}px`,
            } as React.CSSProperties}
          >
            <h3 className={styles.sectionTitle}>
              Featured Products
            </h3>
          <div className={styles.marqueeContainer}>
            <div className={styles.marqueeTrack}>
              {[...featuredProducts, ...featuredProducts].map((product, index) => (
                <div key={`${product.id}-${index}`} className={styles.productCardMarquee}>
                  <Link href={`/products/${product.id}`} className={styles.imageWrapper}>
                    {product.image.match(/\.(mp4|webm)$/i) ? (
                      <video src={product.image} autoPlay loop muted playsInline className={styles.productImage} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <Image src={product.image} alt={product.title} width={600} height={600} className={styles.productImage} unoptimized />
                    )}
                  </Link>
                  <Link href={`/products/${product.id}`}>
                    <h4 className={styles.productTitle}>{product.title}</h4>
                  </Link>
                  <p className={styles.productPrice}>{product.price}</p>
                  <button 
                    className={styles.addToCartBtn}
                    onClick={() => addToCart({
                      id: String(product.id),
                      name: product.title,
                      price: parseInt(product.price.replace(/[^0-9]/g, '')),
                      image: product.image,
                      quantity: 1
                    })}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
          </section>
        </ScrollReveal>

        {/* ── OTHER SECTIONS — Handle their own scroll animations ── */}
        <AntiTarnishSection />
        <ShopByCategory />
        <WatchAndBuy />
        <ReviewsSection />
      </div>

      </PageTransition>

      {/* ── LEAD CATCHER — fires 10s after loader done ── */}
      <LeadCatcher isOpen={showLead} onClose={() => setShowLead(false)} />
    </>
  );
}
