"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Products.module.scss';

const products = [
  { id: 1, name: 'Ethiopian Gold', price: '$24', tag: 'FRUITY', img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e' },
  { id: 2, name: 'Dark Velvet', price: '$32', tag: 'ROASTED', img: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780' },
  { id: 3, name: 'Arctic Brew', price: '$18', tag: 'COLD', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c' },
];

const Products = () => {
  return (
    <section className={styles.productSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Signature Series</span>
          <h2>The Collection</h2>
        </div>

        <div className={styles.grid}>
          {products.map((item, index) => (
            <motion.div 
              key={item.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              // Magic line: Animation sirf ek baar hogi
              viewport={{ once: true, amount: 0.2 }} 
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15, 
                ease: [0.21, 1, 0.36, 1] 
              }}
            >
              <div className={styles.imageWrapper}>
                <motion.img 
                  src={item.img} 
                  alt={item.name} 
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.8 }}
                />
                <span className={styles.tag}>{item.tag}</span>
              </div>
              
              <div className={styles.content}>
                <div className={styles.info}>
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                </div>
                <button className={styles.buyBtn} aria-label="Add to cart">+</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;