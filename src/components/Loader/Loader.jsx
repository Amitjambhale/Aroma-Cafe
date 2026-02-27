"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Loader.module.scss';

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2-3 seconds baad loader hat jayega
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div 
          className={styles.loaderWrapper}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className={styles.content}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              className={styles.logoBox}
            >
              <img src="/logo2.png" alt="Loading..." />
            </motion.div>
            
            <div className={styles.progressContainer}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className={styles.progressBar}
              />
            </div>
            <p>CRAFTING PERFECTION</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;