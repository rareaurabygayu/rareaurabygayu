"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './ReviewsSection.module.css';

type Review = {
  id: string | number;
  name: string;
  text: string;
  image: string | null;
  rating: number;
};

const STATIC_REVIEWS: Review[] = [
  {
    id: 1,
    name: "KRATI",
    text: "I recently purchased a necklace from Rare Aura, and I'm beyond impressed! The quality is outstanding, and the anti-tarnish feature truly works. I've worn it multiple times, and it still looks as good as new. Highly recommend for anyone who loves classic, elegant jewelry!",
    image: "/pearl-necklace.png",
    rating: 5
  },
  {
    id: 2,
    name: "ANANYA",
    text: "Absolutely in love with the dainty designs. The packaging was beautiful, and the jewelry itself feels so premium. It's my go-to store for everyday wear and special occasions alike.",
    image: "/drop-earrings.png",
    rating: 5
  },
  {
    id: 3,
    name: "SNEHA",
    text: "The perfect gift! I bought a bracelet for my sister and she hasn't taken it off since. It really doesn't lose its shine even after showering. Rare Aura is now my favorite jewelry brand.",
    image: "/pearl-bracelet.png",
    rating: 5
  }
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>(STATIC_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetch("/api/reviews", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.reviews && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
        // If no DB reviews, keep static fallback
      })
      .catch(() => {/* keep static */});
  }, []);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentReview = reviews[currentIndex];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const rightVariants = {
    hidden: { opacity: 0, scale: 0.95, rotate: 2 },
    visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.8, delay: 0.2 } }
  };

  const { ref: containerRef, inView: containerInView } = useScrollReveal();
  const { ref: bannerRef, inView: bannerInView } = useScrollReveal();

  return (
    <>
      <section 
        className={styles.reviewsSection}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div 
          ref={containerRef}
          className={`container ${styles.container}`}
          variants={containerVariants}
          initial="hidden"
          animate={containerInView ? "visible" : "hidden"}
        >
          
          <div className={styles.leftContent}>
            <div>
              <motion.div variants={itemVariants} className={styles.stars}>
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#d4af37" color="#d4af37" />
                ))}
              </motion.div>
              <motion.p variants={itemVariants} className={styles.reviewerName}>{currentReview.name}</motion.p>
              <motion.h2 variants={itemVariants} className={styles.reviewText}>{currentReview.text}</motion.h2>
            </div>
            
            <motion.div variants={itemVariants} className={styles.paginationPill}>
              <button className={styles.pageButton} onClick={prevReview} aria-label="Previous review">
                <ArrowLeft size={16} />
              </button>
              <span className={styles.pageIndicator}>
                {currentIndex + 1}/{reviews.length}
              </span>
              <button className={styles.pageButton} onClick={nextReview} aria-label="Next review">
                <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>

          <motion.div variants={rightVariants} className={styles.rightContent}>
            <div className={styles.imagesContainer}>
              {reviews.map((review, idx) => {
                // Calculate position relative to current index
                let position = idx - currentIndex;
                if (position < 0) position += reviews.length; // Wrap around for a continuous loop look
                
                // Only show current and next one clearly
                const isActive = position === 0;
                const isNext = position === 1;
                
                let className = styles.imageCard;
                if (isActive) className += ` ${styles.activeCard}`;
                else if (isNext) className += ` ${styles.nextCard}`;
                else className += ` ${styles.hiddenCard}`;

                return (
                  <motion.div 
                    key={review.id} 
                    className={className}
                    animate={{ opacity: isActive || isNext ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {review.image && (
                      <Image 
                        src={review.image} 
                        alt={`Review by ${review.name}`}
                        fill
                        style={{ objectFit: 'cover' }}
                        unoptimized
                      />
                    )}
                  </motion.div>
                );
              })}
              
              <button className={styles.cartButton} aria-label="Add to cart">
                <ShoppingCart size={20} color="#fff" />
              </button>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* Feature Banner */}
      <motion.div 
        ref={bannerRef}
        className={styles.featureBanner}
        initial={{ opacity: 0, y: 20 }}
        animate={bannerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className={`container ${styles.bannerContainer}`}>
          <span className={styles.bannerItem}>TIMELESS & VERSATILE DESIGNS</span>
          <span className={styles.bannerItem}>LIGHTWEIGHT & COMFORTABLE</span>
          <span className={styles.bannerItem}>PERFECT FOR GIFTING</span>
        </div>
      </motion.div>
    </>
  );
}
