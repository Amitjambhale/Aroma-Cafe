"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.scss';

const sections = [
  {
    id: "01",
    title: "THE LEGACY",
    subtitle: "A Dream in Silk",
    desc: "Since 1994, we have mastered the art of texture. Our laboratory in Delhi is where science meets sweetness to create pure silk on the palate.",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
  },
  {
    id: "02",
    title: "THE SOURCE",
    subtitle: "Peak to Scoop",
    desc: "From Madagascar's sun-drenched vines to Ethiopia's high-altitude cocoa, we only source the world's most rare and honest ingredients.",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
  },
  {
    id: "03",
    title: "THE CRAFT",
    subtitle: "Micro-Batch Rituals",
    desc: "We don't mass produce. Every flavor is churned in batches of ten, ensuring the precise molecular signature of every scoop.",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
  }
];

export default function About() {
  return (
    <main className={styles.heritageWrapper}>
      {/* Premium Hero Section */}
      <section className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className={styles.heroContent}
        >
          <span className={styles.label}>ESTABLISHED 1994</span>
          <h1>The <span>Artisan</span> Story</h1>
          <p className={styles.heroSub}>The pursuit of artisanal perfection.</p>
        </motion.div>
      </section>

      {/* Story Sections */}
      {sections.map((item, i) => (
        <section key={item.id} className={styles.storySection}>
          <div className={`${styles.container} ${i % 2 !== 0 ? styles.reverse : ''}`}>

            {/* 3D Image Card with Reveal */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40, rotateY: i % 2 === 0 ? 10 : -10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={styles.imageBox}
            >
              <div className={styles.imgWrapper}>
                <img src={item.img} alt={item.title} />
                <motion.span
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className={styles.floatingNum}
                >
                  {item.id}
                </motion.span>
              </div>
            </motion.div>

            {/* Premium Typography Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={styles.textBox}
            >
              <span className={styles.secTitle}>{item.title}</span>
              <h2>{item.subtitle}</h2>
              <p>{item.desc}</p>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60px" }}
                transition={{ duration: 0.8 }}
                className={styles.goldDivider}
              />
            </motion.div>
          </div>
        </section>
      ))}

      {/* Philosophy Quote */}
      {/* <section className={styles.philosophy}>
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className={styles.quote}
        >
          "Dessert is not just food; it is a sensory ritual that pauses time."
          <span>— THE FOUNDER</span>
        </motion.blockquote>
      </section> */}
    </main>
  );
}