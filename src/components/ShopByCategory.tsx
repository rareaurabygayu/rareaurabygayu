"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from '../app/page.module.css';

const CATEGORIES_DEFAULT = [
  { 
    name: "EARRINGS", 
    image: "/drop-earrings.png",
    productName: "Elegant Pearl Drop",
    vendor: "RARE AURA",
    price: 1299.00,
    originalPrice: 2000.00
  },
  { 
    name: "NECKLACES", 
    image: "/pearl-necklace.png",
    productName: "Classic Choker",
    vendor: "RARE AURA",
    price: 2499.00,
    originalPrice: 3500.00
  },
  { 
    name: "BRACELETS", 
    image: "/pearl-bracelet.png",
    productName: "Vintage Pearl Bracelet",
    vendor: "RARE AURA",
    price: 1899.00,
    originalPrice: 2500.00
  },
  { 
    name: "RINGS", 
    image: "/kundan-set.png",
    productName: "Adjustable Golden Heart",
    vendor: "RARE AURA",
    price: 799.00,
    originalPrice: 2000.00
  },
  { 
    name: "VINTAGE WATCHES", 
    image: "/pearl-bracelet.png",
    productName: "Classic Gold Timepiece",
    vendor: "RARE AURA",
    price: 3999.00,
    originalPrice: 5000.00
  },
  { 
    name: "VALUE SETS", 
    image: "/kundan-set.png",
    productName: "Royal Kundan Set",
    vendor: "RARE AURA",
    price: 4999.00,
    originalPrice: 7000.00
  },
  { 
    name: "OCEAN PALETTE", 
    image: "/drop-earrings.png",
    productName: "Ocean Pearl Drop",
    vendor: "RARE AURA",
    price: 1499.00,
    originalPrice: 2200.00
  },
  { 
    name: "HANDMADE EARRINGS", 
    image: "/drop-earrings.png",
    productName: "Handcrafted Hoops",
    vendor: "RARE AURA",
    price: 999.00,
    originalPrice: 1500.00
  }
];

export default function ShopByCategory() {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [shopCategories, setShopCategories] = useState(CATEGORIES_DEFAULT);

  useEffect(() => {
    const keys = [
      'category_earrings', 'category_necklaces', 'category_bracelets', 'category_rings',
      'category_watches',  'category_value_sets', 'category_ocean',    'category_handmade',
    ];
    Promise.all([
      fetch('/api/products', { cache: 'no-store' }).then(r => r.json()),
      fetch('/api/site-images', { cache: 'no-store' }).then(r => r.json()),
    ])
      .then(([productData, imgs]: [any, Record<string, string>]) => {
        const liveProducts = productData?.products ?? [];
        
        setShopCategories((prev) =>
          prev.map((cat, i) => {
            // Find a product that matches this category
            const match = liveProducts.find((p: any) => p.category.toLowerCase() === cat.name.toLowerCase());
            
            return {
              ...cat,
              image: imgs[keys[i]] || cat.image,
              productName: match ? match.name : cat.productName,
              price: match ? Number(match.price) : cat.price,
              originalPrice: match ? Number(match.price) * 1.5 : cat.originalPrice
            };
          })
        );
      })
      .catch(() => {/* keep static fallbacks */});
  }, []);

  const activeCategory = shopCategories[hoveredIndex];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.3 } }
  };

  const { ref, inView } = useScrollReveal();

  return (
    <section className={styles.shopByCategorySectionWrapper}>
      <motion.div 
        ref={ref}
        className={`container ${styles.shopByCategorySectionInner}`}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className={styles.shopByCategoryContainer}>
          <div className={styles.shopByCategoryLeft}>
            <motion.p variants={itemVariants} className={styles.shopByCategorySubtitle}>DISCOVER YOUR PERFECT PIECE</motion.p>
            <motion.h3 variants={itemVariants} className={styles.shopByCategoryTitle}>Shop by Category</motion.h3>
            <ul className={styles.shopByCategoryList}>
              {shopCategories.map((category, index) => (
                <motion.li 
                  key={index} 
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredIndex(index)}
                >
                  <Link href={`/collections/${category.name.toLowerCase().replace(/ /g, '-')}`} className={styles.shopByCategoryLink}>
                    {category.name}
                    <div className={styles.linkRight}>
                      {hoveredIndex === index ? (
                        <span className={styles.moreText}><ArrowUpRight size={18} /> More</span>
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
          <motion.div variants={rightVariants} className={styles.shopByCategoryRight}>
            <div className={styles.shopByCategoryImageWrapper}>
              <AnimatePresence>
                {shopCategories.map((category, index) => (
                  hoveredIndex === index && (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, scale: 1 }}
                      animate={{ opacity: 1, scale: 1.05 }}
                      exit={{ opacity: 0, scale: 1 }}
                      transition={{ 
                        opacity: { duration: 0.5 },
                        scale: { duration: 10, ease: "linear" }
                      }}
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}
                    >
                      <Image 
                        src={category.image} 
                        alt={category.name} 
                        fill 
                        style={{ objectFit: 'cover' }}
                        className={styles.shopByCategoryFeaturedImage} 
                        unoptimized
                      />
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
              <div className={styles.shopByCategoryPill}>
                <div className={styles.pillLeft}>
                  <span className={styles.pillVendor}>{activeCategory.vendor}</span>
                  <span className={styles.pillName}>{activeCategory.productName}</span>
                </div>
                <div className={styles.pillRight}>
                  <span className={styles.pillPriceSale}>Rs. {Number(activeCategory.price).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  {activeCategory.originalPrice && (
                    <span className={styles.pillPriceOriginal}>Rs. {Number(activeCategory.originalPrice).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
