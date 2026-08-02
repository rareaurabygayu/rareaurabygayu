"use client";

import Image from "next/image";
import { useState, use, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShoppingBag, Check } from "lucide-react";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import { useScrollReveal, fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem } from "@/hooks/useScrollReveal";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

export type ProductData = {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  category: string;
  description: string;
  details: string[];
  images: string[];
};

export default function ProductClient({ initialProduct }: { initialProduct: ProductData }) {
  const [product] = useState<ProductData>(initialProduct);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [toastVisible, setToastVisible] = useState(false);
  const { addToCart, setIsCheckingOut } = useCart();

  const breadcrumb = useScrollReveal();
  const mainImage = useScrollReveal();
  const productInfo = useScrollReveal();
  const thumbnails = useScrollReveal();
  const tabs = useScrollReveal();

  // Reset active image when navigating between products
  useEffect(() => { setActiveImage(0); }, [product.id]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.priceNum,
      image: product.images[0],
      quantity: quantity,
    });
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2800);
  };

  const handleBuyNow = () => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.priceNum,
      image: product.images[0],
      quantity: quantity,
    });
    setIsCheckingOut(true);
  };

  return (
    <PageTransition>
      <div className={`container ${styles.productPage}`}>
        <motion.nav
          ref={breadcrumb.ref}
          className={styles.breadcrumbs}
          variants={fadeUp}
          initial="hidden"
          animate={breadcrumb.inView ? "visible" : "hidden"}
        >
          <Link href="/">Home</Link> <ChevronRight size={14} />
          <Link href="/shop">Products</Link> <ChevronRight size={14} />
          <span>{product.title}</span>
        </motion.nav>

        <div className={styles.productLayout}>
          {/* Image Gallery */}
          <div className={styles.gallery}>
            <motion.div
              ref={mainImage.ref}
              className={styles.mainImage}
              variants={fadeLeft}
              initial="hidden"
              animate={mainImage.inView ? "visible" : "hidden"}
            >
              {product.images[activeImage]?.match(/\.(mp4|webm)$/i) ? (
                <video
                  src={product.images[activeImage]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.image}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <Image
                  src={product.images[activeImage]}
                  alt={product.title}
                  width={800}
                  height={800}
                  className={styles.image}
                  unoptimized
                />
              )}
            </motion.div>
            <motion.div
              ref={thumbnails.ref}
              className={styles.thumbnailList}
              variants={staggerContainer(0.1)}
              initial="hidden"
              animate={thumbnails.inView ? "visible" : "hidden"}
            >
              {product.images.map((img, index) => (
                <motion.button
                  key={index}
                  className={`${styles.thumbnail} ${activeImage === index ? styles.activeThumbnail : ''}`}
                  onClick={() => setActiveImage(index)}
                  variants={staggerItem}
                >
                  {img.match(/\.(mp4|webm)$/i) ? (
                    <video src={img} muted playsInline className={styles.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <Image src={img} alt={`View ${index + 1}`} width={100} height={100} unoptimized />
                  )}
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Product Info */}
          <motion.div
            ref={productInfo.ref}
            className={styles.productInfo}
            variants={fadeRight}
            initial="hidden"
            animate={productInfo.inView ? "visible" : "hidden"}
          >
            <span className={styles.productCategory}>{product.category}</span>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.price}>{product.price}</p>
            <p className={styles.taxInfo}>Tax included. Shipping calculated at checkout.</p>

            <div className={styles.quantitySelector}>
              <label htmlFor="quantity">Quantity</label>
              <div className={styles.quantityControls}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input
                  type="number"
                  id="quantity"
                  value={quantity}
                  min={1}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <button className={styles.addToCart} onClick={handleAddToCart}>
              <ShoppingBag size={18} style={{ marginRight: 8 }} />
              Add to Cart
            </button>

            <button className={styles.buyNow} onClick={handleBuyNow}>Buy Now</button>

            <motion.div
              ref={tabs.ref}
              className={styles.productTabs}
              variants={fadeUp}
              initial="hidden"
              animate={tabs.inView ? "visible" : "hidden"}
            >
              <div className={styles.tabHeaders}>
                <button
                  className={`${styles.tabHeader} ${activeTab === 'description' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button
                  className={`${styles.tabHeader} ${activeTab === 'details' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('details')}
                >
                  Details
                </button>
              </div>
              <div className={styles.tabContent}>
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'details' && (
                  <ul>
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Toast notification */}
      <div className={`${styles.toast} ${toastVisible ? styles.toastVisible : ''}`}>
        <Check size={16} />
        <span>{product.title} added to cart!</span>
      </div>
    </PageTransition>
  );
}
