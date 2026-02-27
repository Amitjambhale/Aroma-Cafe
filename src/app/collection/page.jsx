"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import styles from './Collection.module.scss';

const categories = ["ALL", "SIGNATURE", "SEASONAL", "VEGAN"];

const products = [
  { id: 4, name: 'Vanilla Silk', price: '$22', cat: 'VEGAN', note: 'Madagascar Bean, Almond', img: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371' },
  { id: 5, name: 'Rose Petal', price: '$28', cat: 'SEASONAL', note: 'Organic Rose, Pistachio', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb' },
  { id: 6, name: 'Truffle Noir', price: '$45', cat: 'SIGNATURE', note: 'Black Truffle, Infused Cream', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b' },
  { id: 1, name: 'Ethiopian Gold', price: '$24', cat: 'SIGNATURE', note: 'Honey, Jasmine, Citrus', img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e' },
  { id: 2, name: 'Dark Velvet', price: '$32', cat: 'SIGNATURE', note: '70% Cocoa, Sea Salt', img: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780' },
  { id: 3, name: 'Arctic Brew', price: '$18', cat: 'SEASONAL', note: 'Mint, White Choco', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c' },
  
];

export default function Collection() {
  const [filter, setFilter] = useState("ALL");
  const filtered = products.filter(p => filter === "ALL" || p.cat === filter);

  return (
    <main className={styles.wrapper}>
      <header className={styles.header}>
        <span className={styles.label}>ARTISAN SELECTION</span>
        <h1>The <span>Collection</span></h1>
        <div className={styles.filters}>
          {["ALL", "SIGNATURE", "SEASONAL", "VEGAN"].map(c => (
            <button key={c} onClick={() => setFilter(c)} className={filter === c ? styles.active : ""}>{c}</button>
          ))}
        </div>
      </header>

      <motion.div layout className={styles.grid}>
        <AnimatePresence mode='popLayout'>
          {filtered.map((item) => (
            <motion.div layout key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className={styles.card}>
              <div className={styles.imgBox}>
                <img src={item.img} alt={item.name} />
                <div className={styles.hoverUI}><button>QUICK ADD +</button></div>
              </div>
              <div className={styles.info}>
                <div><h3>{item.name}</h3><span>{item.cat}</span></div>
                <p>{item.price}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}