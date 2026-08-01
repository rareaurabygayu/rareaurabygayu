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

// Static details/descriptions — only used as fallback for content not stored in DB
const STATIC_DETAILS: Record<string, { description: string; details: string[]; images: string[] }> = {
  "1": {
    description: "A timeless piece that adds elegance to any outfit. Handcrafted with precision, featuring lustrous freshwater pearls strung on a delicate 18K gold-plated chain.",
    details: ["Material: Freshwater Pearls", "Length: 18 inches", "Clasp: Gold-plated 925 Silver", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-necklace.png", "/drop-earrings.png"],
  },
  "2": {
    description: "Delicate drop earrings featuring hand-picked pearls that catch the light beautifully. Perfect for both everyday wear and special occasions.",
    details: ["Material: Freshwater Pearls", "Drop length: 3.5 cm", "Closure: Push-back", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/drop-earrings.png", "/pearl-necklace.png"],
  },
  "3": {
    description: "A vintage-inspired bracelet with a row of perfectly matched pearls. Adjustable to fit all wrist sizes comfortably.",
    details: ["Material: Freshwater Pearls", "Adjustable: 6–8 inches", "Clasp: Lobster claw", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-bracelet.png", "/kundan-set.png"],
  },
  "4": {
    description: "An opulent Kundan jewellery set featuring intricate goldwork and semi-precious stones. Includes necklace, earrings, and maang tikka.",
    details: ["Includes: Necklace, Earrings & Maang Tikka", "Material: Kundan with Gold Plating", "Stones: Semi-precious", "Hypoallergenic & Nickel-free"],
    images: ["/kundan-set.png", "/pearl-necklace.png"],
  },
  "5": {
    description: "A minimalist beaded necklace with tiny 18K gold-plated beads. Stackable and perfect for layering looks.",
    details: ["Material: 18K Gold Plated Brass", "Length: 16 inches", "Clasp: Spring ring", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-necklace.png", "/pearl-bracelet.png"],
  },
  "6": {
    description: "A sleek, everyday gold chain that pairs beautifully with any pendant or worn alone as a subtle statement.",
    details: ["Material: 18K Gold Plated Brass", "Length: 20 inches", "Width: 2mm", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-bracelet.png", "/drop-earrings.png"],
  },
  "7": {
    description: "An adorable adjustable ring featuring a delicate golden heart. One size fits all — adjustable band for a perfect fit.",
    details: ["Material: 18K Gold Plated Brass", "Size: Adjustable (US 5–8)", "Width: 2mm", "Hypoallergenic & Nickel-free"],
    images: ["/drop-earrings.png", "/kundan-set.png"],
  },
  "8": {
    description: "Ocean-inspired pearl drop earrings with a subtle iridescent lustre. Lightweight and comfortable for all-day wear.",
    details: ["Material: Freshwater Pearls", "Drop length: 4 cm", "Closure: Push-back", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/drop-earrings.png", "/pearl-necklace.png"],
  },
};

const DEFAULT_STATIC = {
  description: "A beautiful piece from our exclusive collection.",
  details: ["Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
  images: ["/placeholder.png"],
};

type ProductData = {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  category: string;
  description: string;
  details: string[];
  images: string[];
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  // Build initial state from static fallback
  const staticFallback = STATIC_DETAILS[id] ?? DEFAULT_STATIC;
  const [product, setProduct] = useState<ProductData>({
    id,
    title: "Loading...",
    price: "—",
    priceNum: 0,
    category: "",
    description: staticFallback.description,
    details: staticFallback.details,
    images: staticFallback.images,
  });

  useEffect(() => {
    fetch("/api/products", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.products) {
          // Try matching by DB id first, then by numeric index for legacy numeric ids
          const found = data.products.find((p: any) => String(p.id) === String(id))
            ?? data.products[Number(id) - 1];
          if (found) {
            const staticDetails = STATIC_DETAILS[id] ?? STATIC_DETAILS[String(data.products.indexOf(found) + 1)] ?? DEFAULT_STATIC;
            const dbImage = found.imageUrl && found.imageUrl !== "" ? found.imageUrl : null;
            
            let dbImages: string[] = [];
            if (found.images) {
              try { dbImages = JSON.parse(found.images); } catch(e){}
            }
            if (dbImages.length === 0 && dbImage) {
              dbImages = [dbImage];
            }

            const finalImages = dbImages.length > 0 
              ? [...dbImages, ...staticDetails.images.slice(dbImages.length)] 
              : staticDetails.images;

            setProduct({
              id: String(found.id),
              title: found.name,
              price: `₹${Number(found.price).toLocaleString("en-IN")}`,
              priceNum: Number(found.price),
              category: found.category,
              description: staticDetails.description,
              details: staticDetails.details,
              images: finalImages,
            });
          }
        }
      })
      .catch(console.error);
  }, [id]);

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
  useEffect(() => { setActiveImage(0); }, [id]);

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
