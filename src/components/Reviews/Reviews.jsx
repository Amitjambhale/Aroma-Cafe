"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Reviews.module.scss';


const reviews = [
  {
    id: 1,
    name: "Rahul Khanna",
    text: "EVERY FLAVOR TELLS A STORY OF QUALITY AND PASSION.",
    role: "LIFESTYLE CURATOR",
    rating: 5,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
  },
 
  {
    id: 2,
    name: "Sanya Malhotra",
    text: "THE BALANCE OF FLAVORS IS ARCHITECTURAL AND BOLD.",
    role: "FOOD CRITIC @ DELIGHT",
    rating: 5,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },

   {
    id: 3,
    name: "Aarav Sharma",
    text: "THE TEXTURE IS UNLIKE ANYTHING ELSE. PURE SILK IN EVERY SCOOP.",
    role: "ICE CREAM CONNOISSEUR",
    rating: 5,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  },

  {
    id: 4,
    name: "Ishani Mehra",
    text: "A MASTERCLASS IN ARTISAN DESSERTS. SIMPLY CAPTIVATING.",
    role: "PASTRY BLOGGER",
    rating: 5,
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
  },

  {
    id: 5,
    name: "Vikram Das",
    text: "10/10 PRESENTATION. A SENSORY RITUAL FOR THE SOUL.",
    role: "EXECUTIVE CHEF",
    rating: 5,
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
  },

];

const Reviews = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.reviewSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>THE CONNOISSEURS</span>
          <div className={styles.counter}>0{index + 1} / 0{reviews.length}</div>
        </div>

        <div className={styles.mainDisplay}>
          {/* Image Side - Normal but Premium */}
          <div className={styles.imageSide}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6 }}
                className={styles.imgFrame}
              >
                <img src={reviews[index].img} alt={reviews[index].name} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Info Side - Rich & Compact */}
          <div className={styles.textSide}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < reviews[index].rating ? styles.gold : styles.grey}>★</span>
                  ))}
                </div>

                <h2 className={styles.quote}>"{reviews[index].text}"</h2>

                <div className={styles.authorBox}>
                  <strong>{reviews[index].name}</strong>
                  <span>{reviews[index].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress Nav */}
            <div className={styles.nav}>
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={index === i ? styles.active : ""}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;