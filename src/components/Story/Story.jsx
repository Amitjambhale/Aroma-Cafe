"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Story.module.scss';

const Story = () => {
    const steps = [
        { id: "01", title: "THE BREW", desc: "A sensory ritual in every drop.", img: "https://images.unsplash.com/photo-1498804103079-a6351b050096" },
        { id: "03", title: "THE ROAST", desc: "Precision roasting in micro-batches.", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },
        { id: "02", title: "THE SOURCE", desc: "Sourced from high-altitude peaks.", img: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371' },
    ];

    return (
        <section className={styles.storySection}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={styles.label}
                    >
                        OUR CRAFT
                    </motion.span>
                    <motion.h2 
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        The Art of <span>Extraction</span>
                    </motion.h2>
                </div>

                <div className={styles.timeline}>
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.id}
                            className={styles.stepCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            // Ye line har card ko stable rakhegi scroll ke baad
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ 
                                duration: 0.8, 
                                delay: i * 0.2, 
                                ease: [0.21, 1, 0.36, 1] 
                            }}
                        >
                            <div className={styles.imageBox}>
                                <img src={step.img} alt={step.title} />
                                <div className={styles.number}>{step.id}</div>
                            </div>
                            <div className={styles.info}>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                                <div className={styles.dotLine}></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Story;