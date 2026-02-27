"use client";
import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import styles from './Hero.module.scss';

const Hero = () => {
  const { scrollY } = useScroll();
  
  // Spring physics for smoother movement
  const springConfig = { stiffness: 100, damping: 30 };
  
  const y1 = useSpring(useTransform(scrollY, [0, 500], [0, 150]), springConfig);
  const y2 = useSpring(useTransform(scrollY, [0, 500], [0, -150]), springConfig);

  return (
    <section className={styles.heroWrapper}>
      {/* Decorative Background Text - Luxury Touch */}
      <div className={styles.bgText}>AROMA</div>

      {/* Floating 3D Elements */}
      <motion.div style={{ y: y1 }} className={styles.floatingBean1}>☕</motion.div>
      <motion.div style={{ y: y2, rotate: 45 }} className={styles.floatingBean2}>🍃</motion.div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.badge}
          >
            <span className={styles.dot}></span>
            EST. 2026 • PREMIUM ROASTERY
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Elevate Your <br /> 
            <span className={styles.gradientText}>Coffee Ritual</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Experience the 0.1% of global roasts. A curated sanctuary 
            for the fine art of the perfect brew.
          </motion.p>

          <div className={styles.btnGroup}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={styles.primaryBtn}
            >
              Order Now
            </motion.button>
            <motion.button 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.05)" }}
              className={styles.glassBtn}
            >
              Virtual Tour
            </motion.button>
          </div>
        </div>

        {/* 3D Arch Card with Enhanced Depth */}
        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          whileHover={{ 
            rotateY: 12, 
            rotateX: -5, 
            scale: 1.02,
            transition: { duration: 0.4 } 
          }}
        >
          <div className={styles.archFrame}>
            <div className={styles.glassOverlay}>
              <span>PREMIUM SELECTION</span>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" 
              alt="Premium Coffee" 
            />
            {/* Inner Shadow for depth */}
            <div className={styles.innerShadow}></div>
          </div>
          
          {/* Floating Price Tag on top of image */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className={styles.floatingTag}
          >
            <strong>$12.00</strong>
            <small>SIGNATURE</small>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;