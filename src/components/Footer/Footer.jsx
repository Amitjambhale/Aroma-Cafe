"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Footer.module.scss';

const Footer = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                <div className={styles.mainGrid}>
                    {/* Column 1: Brand Personality */}
                    <div className={styles.col}>
                        <h2 className={styles.logo}>SILK <span>&</span> SCOOP</h2>
                        <p className={styles.aboutText}>
                            Redefining the art of frozen desserts. Sourced from the finest peaks,
                            crafted for the ultimate connoisseur.
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#">INSTAGRAM</a>
                            <span className={styles.dot}></span>
                            <a href="#">PINTEREST</a>
                        </div>
                    </div>

                    {/* Column 2: Quick Navigation */}
                    <div className={styles.col}>
                        <span className={styles.label}>EXPLORE</span>
                        <ul className={styles.navLinks}>
                            <li><a href="/collection">Collection</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                            <li><a href="#">Private Events</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact & Newsletter */}
                    <div className={styles.col}>
                        <span className={styles.label}>STAY UPDATED</span>
                        <p className={styles.subText}>Get invites to our limited flavor drops.</p>
                        <div className={styles.newsletterGroup}>
                            <input type="email" placeholder="Your Email Address" />
                            <button>JOIN</button>
                        </div>
                        <p className={styles.contactInfo}>concierge@silkandscoop.com</p>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <div className={styles.legal}>
                        <span>© 2026 SILK & SCOOP.</span>
                        <div className={styles.legalLinks}>
                            <a href="#">PRIVACY</a>
                            <a href="#">TERMS</a>
                        </div>
                    </div>
                    <button onClick={scrollToTop} className={styles.topBtn}>
                        BACK TO TOP ↑
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;