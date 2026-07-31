"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import { useScrollReveal, fadeUp, fadeLeft, staggerContainer, staggerItem } from '@/hooks/useScrollReveal';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

type Product = {
  id: string | number;
  title: string;
  price: string;
  priceNum: number;
  image: string;
  category: string;
};

const STATIC_FALLBACKS: Product[] = [
  { id: 1, title: "Classic Pearl Necklace", price: "₹999", priceNum: 999, image: "/pearl-necklace.png", category: "Necklaces" },
  { id: 2, title: "Elegant Drop Earrings", price: "₹1,299", priceNum: 1299, image: "/drop-earrings.png", category: "Earrings" },
  { id: 3, title: "Vintage Pearl Bracelet", price: "₹1,899", priceNum: 1899, image: "/pearl-bracelet.png", category: "Bracelets" },
  { id: 4, title: "Royal Kundan Set", price: "₹4,999", priceNum: 4999, image: "/kundan-set.png", category: "Value Sets" },
  { id: 5, title: "Dainty 18K Beaded Necklace", price: "₹799", priceNum: 799, image: "/pearl-necklace.png", category: "Necklaces" },
  { id: 6, title: "Classic Gold Chain", price: "₹899", priceNum: 899, image: "/pearl-bracelet.png", category: "Necklaces" },
  { id: 7, title: "Adjustable Golden Heart Ring", price: "₹799", priceNum: 799, image: "/drop-earrings.png", category: "Rings" },
  { id: 8, title: "Ocean Pearl Drop Earrings", price: "₹1,499", priceNum: 1499, image: "/drop-earrings.png", category: "Earrings" },
];

export default function ShopPage() {
  const [allProducts, setAllProducts] = useState<Product[]>(STATIC_FALLBACKS);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Featured");
  const { addToCart } = useCart();
  const header = useScrollReveal();
  const sidebar = useScrollReveal();
  const grid = useScrollReveal();

  useEffect(() => {
    fetch("/api/products", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.products && data.products.length > 0) {
          const mapped: Product[] = data.products.map((p: any) => ({
            id: p.id,
            title: p.name,
            price: `₹${Number(p.price).toLocaleString("en-IN")}`,
            priceNum: Number(p.price),
            image: p.imageUrl || "/placeholder.png",
            category: p.category,
          }));
          setAllProducts(mapped);
        }
      })
      .catch(console.error);
  }, []);

  const defaultCategories = ["Necklaces", "Earrings", "Bracelets", "Rings", "Pendants", "Watches"];
  const dynamicCategories = Array.from(new Set(allProducts.map(p => p.category)));
  // Capitalize dynamic categories if they are lowercase like "watch"
  const formattedDynamic = dynamicCategories.map(c => c.charAt(0).toUpperCase() + c.slice(1));
  const categories = Array.from(new Set([...defaultCategories, ...formattedDynamic]));
  const priceRanges = ["Under ₹1000", "₹1000 - ₹2000", "Over ₹2000"];

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const handlePriceChange = (priceRange: string) => {
    setSelectedPrices(prev =>
      prev.includes(priceRange) ? prev.filter(p => p !== priceRange) : [...prev, priceRange]
    );
  };

  const getPriceValue = (priceStr: string) => parseInt(priceStr.replace(/[^0-9]/g, ''));

  const filteredProducts = allProducts.filter(product => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.some(
      cat => cat.toLowerCase() === product.category.toLowerCase()
    );
    let priceMatch = true;
    if (selectedPrices.length > 0) {
      const priceVal = getPriceValue(product.price);
      priceMatch = selectedPrices.some(range => {
        if (range === "Under ₹1000") return priceVal < 1000;
        if (range === "₹1000 - ₹2000") return priceVal >= 1000 && priceVal <= 2000;
        if (range === "Over ₹2000") return priceVal > 2000;
        return false;
      });
    }
    return categoryMatch && priceMatch;
  });

  if (sortBy === "Price: Low to High") filteredProducts.sort((a, b) => getPriceValue(a.price) - getPriceValue(b.price));
  else if (sortBy === "Price: High to Low") filteredProducts.sort((a, b) => getPriceValue(b.price) - getPriceValue(a.price));

  return (
    <PageTransition>
      <div className={styles.shopPage}>
        <div className={`container ${styles.shopContainer}`}>

          <motion.div
            ref={header.ref}
            className={styles.shopHeader}
            variants={fadeUp}
            initial="hidden"
            animate={header.inView ? "visible" : "hidden"}
          >
            <h1 className={styles.title}>All Collections</h1>
            <p className={styles.subtitle}>Discover our complete range of exquisite, anti-tarnish jewelry.</p>
          </motion.div>

          <div className={styles.shopLayout}>
            {/* Sidebar */}
            <motion.aside
              ref={sidebar.ref}
              className={styles.sidebar}
              variants={fadeLeft}
              initial="hidden"
              animate={sidebar.inView ? "visible" : "hidden"}
            >
              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Categories</h3>
                <div className={styles.checkboxGroup}>
                  {categories.map(category => (
                    <label key={category} className={styles.checkboxLabel}>
                      <input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => handleCategoryChange(category)} className={styles.checkbox} />
                      <span className={styles.customCheckbox}></span>
                      <span className={styles.labelText}>{category}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Price</h3>
                <div className={styles.checkboxGroup}>
                  {priceRanges.map(range => (
                    <label key={range} className={styles.checkboxLabel}>
                      <input type="checkbox" checked={selectedPrices.includes(range)} onChange={() => handlePriceChange(range)} className={styles.checkbox} />
                      <span className={styles.customCheckbox}></span>
                      <span className={styles.labelText}>{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.aside>

            {/* Main Content */}
            <main className={styles.mainContent}>
              <div className={styles.resultsHeader}>
                <p className={styles.resultsCount}>Showing {filteredProducts.length} products</p>
                <div className={styles.sortContainer}>
                  <select className={styles.dropdown} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="Featured">Sort: Featured</option>
                    <option value="Price: Low to High">Price: Low to High</option>
                    <option value="Price: High to Low">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <motion.div
                  ref={grid.ref}
                  className={styles.productGrid}
                  variants={staggerContainer(0.08)}
                  initial="hidden"
                  animate={grid.inView ? "visible" : "hidden"}
                >
                  {filteredProducts.map(product => (
                    <motion.div key={product.id} variants={staggerItem} style={{ height: '100%' }}>
                      <Link href={`/products/${product.id}`} className={styles.productCard}>
                        <div className={styles.imageWrapper}>
                          <Image src={product.image} alt={product.title} fill className={styles.productImage} unoptimized />
                        </div>
                        <div className={styles.productInfo}>
                          <span className={styles.productCategory}>{product.category}</span>
                          <h3 className={styles.productTitle}>{product.title}</h3>
                          <p className={styles.productPrice}>{product.price}</p>
                          <button 
                            className={styles.addToCartBtn} 
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              addToCart({
                                id: product.id.toString(),
                                name: product.title,
                                price: product.priceNum,
                                image: product.image,
                                quantity: 1,
                              });
                            }}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className={styles.noResults}>
                  <p>No products match your selected filters.</p>
                  <button className={styles.clearButton} onClick={() => { setSelectedCategories([]); setSelectedPrices([]); }}>Clear all filters</button>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
