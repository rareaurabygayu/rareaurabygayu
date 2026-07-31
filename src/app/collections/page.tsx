"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { useScrollReveal, fadeUp, fadeLeft, staggerContainer, staggerItem } from "@/hooks/useScrollReveal";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

type Product = {
  id: string | number;
  title: string;
  price: string;
  priceNum: number;
  image: string;
  category: string;
};

const STATIC_FALLBACKS: Product[] = [
  { id: 1, title: "Classic Pearl Necklace",       price: "₹999", priceNum: 999, image: "/pearl-necklace.png",  category: "Necklaces" },
  { id: 2, title: "Elegant Drop Earrings",        price: "₹1,299", priceNum: 1299, image: "/drop-earrings.png",   category: "Earrings" },
  { id: 3, title: "Vintage Pearl Bracelet",       price: "₹1,899", priceNum: 1899, image: "/pearl-bracelet.png",  category: "Bracelets" },
  { id: 4, title: "Royal Kundan Set",             price: "₹4,999", priceNum: 4999, image: "/kundan-set.png",      category: "Value Sets" },
  { id: 5, title: "Dainty 18K Beaded Necklace",  price: "₹799",   priceNum: 799,  image: "/pearl-necklace.png",  category: "Necklaces" },
  { id: 6, title: "Classic Gold Chain",           price: "₹899",   priceNum: 899,  image: "/pearl-bracelet.png",  category: "Necklaces" },
  { id: 7, title: "Adjustable Golden Heart Ring", price: "₹799",   priceNum: 799,  image: "/drop-earrings.png",   category: "Rings" },
  { id: 8, title: "Ocean Pearl Drop Earrings",   price: "₹1,499", priceNum: 1499, image: "/drop-earrings.png",   category: "Earrings" },
];

const priceRanges = [
  { label: "Under ₹1,000", fn: (p: number) => p < 1000 },
  { label: "₹1,000 – ₹2,000", fn: (p: number) => p >= 1000 && p <= 2000 },
  { label: "Over ₹2,000", fn: (p: number) => p > 2000 },
];

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="container" style={{paddingTop: '120px', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Loading collections...</div>}>
      <CollectionsPageContent />
    </Suspense>
  );
}

function CollectionsPageContent() {
  const searchParams = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>(STATIC_FALLBACKS);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const { addToCart } = useCart();

  // Pre-select a category if arriving from a category link (e.g. /collections/necklaces)
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      // Normalize the slug: "vintage-watches" → match against actual DB categories case-insensitively
      setSelectedCats([cat.replace(/-/g, " ")]);
    }
  }, [searchParams]);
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
  const dynamicCategories = Array.from(new Set(allProducts.map((p) => p.category)));
  const formattedDynamic = dynamicCategories.map(c => c.charAt(0).toUpperCase() + c.slice(1));
  const categories = Array.from(new Set([...defaultCategories, ...formattedDynamic]));

  const toggleCat = (cat: string) => {
    const lowerCat = cat.toLowerCase();
    setSelectedCats((prev) =>
      prev.some((c) => c.toLowerCase() === lowerCat)
        ? prev.filter((c) => c.toLowerCase() !== lowerCat)
        : [...prev, cat]
    );
  };

  const togglePrice = (label: string) =>
    setSelectedPrices((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]));

  let filtered = allProducts.filter((p) => {
    const catOk =
      selectedCats.length === 0 ||
      selectedCats.some((c) => c.toLowerCase() === p.category.toLowerCase());
    const priceOk =
      selectedPrices.length === 0 ||
      priceRanges.filter((r) => selectedPrices.includes(r.label)).some((r) => r.fn(p.priceNum));
    return catOk && priceOk;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.priceNum - b.priceNum);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.priceNum - a.priceNum);

  const clearAll = () => { setSelectedCats([]); setSelectedPrices([]); };

  return (
    <PageTransition>
      <div className={`container ${styles.collectionsPage}`}>
        <motion.div
          ref={header.ref}
          className={styles.pageHeader}
          variants={fadeUp}
          initial="hidden"
          animate={header.inView ? "visible" : "hidden"}
        >
          <h1>All Collections</h1>
          <p className={styles.pageSubtitle}>Discover our complete range of exquisite, anti-tarnish jewellery</p>
        </motion.div>

        <div className={styles.layout}>
          <motion.aside
            ref={sidebar.ref}
            className={styles.sidebar}
            variants={fadeLeft}
            initial="hidden"
            animate={sidebar.inView ? "visible" : "hidden"}
          >
            <div className={styles.filterHeader}>
              <h3>Filters</h3>
              {(selectedCats.length > 0 || selectedPrices.length > 0) && (
                <button className={styles.clearBtn} onClick={clearAll}>Clear all</button>
              )}
            </div>

            <div className={styles.filterGroup}>
              <h4>Category</h4>
              <ul>
                {categories.map((cat) => (
                  <li key={cat}>
                    <label className={styles.checkLabel}>
                      <input
                        type="checkbox"
                        checked={selectedCats.some((c) => c.toLowerCase() === cat.toLowerCase())}
                        onChange={() => toggleCat(cat)}
                      />
                      <span>{cat}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.filterGroup}>
              <h4>Price</h4>
              <ul>
                {priceRanges.map((r) => (
                  <li key={r.label}>
                    <label className={styles.checkLabel}>
                      <input
                        type="checkbox"
                        checked={selectedPrices.includes(r.label)}
                        onChange={() => togglePrice(r.label)}
                      />
                      <span>{r.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          <main className={styles.mainContent}>
            <div className={styles.toolbar}>
              <span className={styles.resultCount}>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {filtered.length > 0 ? (
              <motion.div
                ref={grid.ref}
                className={styles.grid}
                variants={staggerContainer(0.08)}
                initial="hidden"
                animate={grid.inView ? "visible" : "hidden"}
              >
                {filtered.map((product) => (
                  <motion.div key={product.id} variants={staggerItem} style={{ height: '100%' }}>
                    <Link href={`/products/${product.id}`} className={styles.productCard}>
                      <div className={styles.imageWrapper}>
                        {product.image.match(/\.(mp4|webm)$/i) ? (
                          <video src={product.image} autoPlay loop muted playsInline className={styles.productImage} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <Image
                            src={product.image}
                            alt={product.title}
                            width={600}
                            height={600}
                            className={styles.productImage}
                            unoptimized
                          />
                        )}
                      </div>
                      <span className={styles.productCat}>{product.category}</span>
                      <h4 className={styles.productTitle}>{product.title}</h4>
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
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className={styles.noResults}>
                <p>No products match your filters.</p>
                <button className={styles.clearBtn} onClick={clearAll}>Clear all filters</button>
              </div>
            )}
          </main>
        </div>
      </div>
    </PageTransition>
  );
}
