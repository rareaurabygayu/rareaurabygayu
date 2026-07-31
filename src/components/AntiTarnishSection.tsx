"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from './AntiTarnishSection.module.css';

const PRODUCTS_DEFAULT = [
  {
    id: "1",
    name: "DAINTY-18K-BEADED-NECKLACE",
    vendor: "Rare Aura",
    price: 799.00,
    originalPrice: 2000.00,
    image: "/pearl-necklace.png",
    status: "In Stock",
  },
  {
    id: "2",
    name: "CLASSIC-GOLD-CHAIN",
    vendor: "Rare Aura",
    price: 899.00,
    originalPrice: 1500.00,
    image: "/kundan-set.png",
    status: "In Stock",
  },
  {
    id: "3",
    name: "ELEGANT-PEARL-DROP",
    vendor: "Rare Aura",
    price: 1299.00,
    originalPrice: 2500.00,
    image: "/drop-earrings.png",
    status: "In Stock",
  }
];

export default function AntiTarnishSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState(PRODUCTS_DEFAULT);

  useEffect(() => {
    // Fetch live products + site-images in parallel
    Promise.all([
      fetch("/api/products", { cache: "no-store" }).then(r => r.json()),
      fetch("/api/site-images", { cache: "no-store" }).then(r => r.json()),
    ])
      .then(([productData, imgs]: [any, Record<string, string>]) => {
        const liveProducts = productData?.products ?? [];
        if (liveProducts.length > 0) {
          // Use first 3 DB products for the carousel
          setProducts(
            liveProducts.slice(0, 3).map((p: any, i: number) => ({
              id: p.id,
              name: p.name.toUpperCase().replace(/\s+/g, "-"),
              vendor: "Rare Aura",
              price: Number(p.price),
              originalPrice: Number(p.price) * 1.5, // display a ~33% discount
              image: imgs[`antitarnish_${i + 1}`] || p.imageUrl || PRODUCTS_DEFAULT[i]?.image || "/placeholder.png",
              status: Number(p.stock) === 0 ? "Sold out" : "In Stock",
            }))
          );
        } else {
          // No DB products yet — just update images from site-images
          setProducts(prev =>
            prev.map((p, i) => {
              const key = `antitarnish_${i + 1}`;
              return imgs[key] ? { ...p, image: imgs[key] } : p;
            })
          );
        }
      })
      .catch(() => {/* keep static fallbacks */});
  }, []);

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const currentProduct = products[currentIndex];

  const leftContent = useScrollReveal();
  const rightContent = useScrollReveal();

  // Swipe logic
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextProduct();
    }
    if (distance < -minSwipeDistance) {
      prevProduct();
    }
  };

  return (
    <section className={styles.antiTarnishSection}>
      {/* Background Images */}
      <div className={styles.backgroundsContainer}>
        {products.map((product, index) => (
          <div 
            key={`bg-${product.id}`}
            className={styles.backgroundImage}
            style={{ 
              backgroundImage: `url(${product.image})`,
              opacity: currentIndex === index ? 1 : 0
            }}
          />
        ))}
        <div className={styles.backgroundOverlay}></div>
      </div>

      <div className={`container ${styles.container}`}>
        <motion.div 
          ref={leftContent.ref}
          className={styles.leftContent}
          initial={{ opacity: 0, x: -50 }}
          animate={leftContent.inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.textContent}>
            <p className={styles.subtitle}>NO FADING, NO DULLNESS, JUST LASTING SHINE</p>
            <h2 className={styles.title}>Anti-Tarnish & Long-Lasting</h2>
          </div>
          <Link href="/about" className={styles.whyChooseLink}>Why Choose Rare Aura?</Link>
        </motion.div>

        <motion.div 
          ref={rightContent.ref}
          className={styles.rightContent}
          initial={{ opacity: 0, x: 50 }}
          animate={rightContent.inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div 
            className={styles.carouselContainer}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            
            {/* Navigation Arrows */}
            <button className={`${styles.navButton} ${styles.prevButton}`} onClick={prevProduct} aria-label="Previous product">
              <ArrowLeft size={20} color="#000" />
            </button>
            <button className={`${styles.navButton} ${styles.nextButton}`} onClick={nextProduct} aria-label="Next product">
              <ArrowRight size={20} color="#000" />
            </button>

            {/* Decorative Frame */}
            <div className={styles.cardFrame}>
              {/* Corner accents */}
              <span className={styles.cornerTR} />
              <span className={styles.cornerBL} />

              {/* Float wrapper — infinite bob animation, unaffected by carousel switch */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                {/* Product Card — only handles fade/slide on product switch */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProduct.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={styles.productCard}
                  >
                    <div className={styles.imageWrapper}>
                      <Image
                        src={currentProduct.image}
                        alt={currentProduct.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        className={styles.productImage}
                        priority
                        unoptimized
                      />
                    </div>

                    {/* Badges */}
                    <div className={styles.badges}>
                      <span className={styles.quickView}>QUICK VIEW</span>
                      <span className={styles.statusBadge}>
                        <span className={currentProduct.status === 'Sold out' ? styles.dotRed : styles.dotGreen}></span>
                        {currentProduct.status}
                      </span>
                    </div>

                    {/* Product Info Pill */}
                    <div className={styles.infoPill}>
                      <div className={styles.pillLeft}>
                        <span className={styles.vendor}>{currentProduct.vendor}</span>
                        <span className={styles.name}>{currentProduct.name}</span>
                      </div>
                      <div className={styles.pillRight}>
                        <span className={styles.currencyLabel}>Rs.</span>
                        <span className={styles.price}>{currentProduct.price.toFixed(2)}</span>
                        <span className={styles.originalPriceWrapper}>
                          <span className={styles.currencyLabelSmall}>Rs.</span>
                          <span className={styles.originalPrice}>{currentProduct.originalPrice.toFixed(2)}</span>
                        </span>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button className={styles.cartButton} aria-label="Add to cart">
                      <ShoppingCart size={20} color="#fff" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Dots */}
            <div className={styles.dots}>
              {products.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
