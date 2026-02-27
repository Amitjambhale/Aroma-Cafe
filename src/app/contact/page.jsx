"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Contact.module.scss';

const ContactPage = () => {
  return (
    <main className={styles.contactWrapper}>
      <section className={styles.hero}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={styles.heroContent}
        >
          <span className={styles.label}>VISIT OUR WORLD</span>
          <h1>The <span>Boutique</span> Locator</h1>
        </motion.div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.container}>
          
          {/* 3D Info Card */}
          <motion.div 
            whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={styles.infoCard}
          >
            <div className={styles.cardContent}>
              <div className={styles.item}>
                <MapPin size={20} className={styles.icon} />
                <div>
                  <h4>Flagship Boutique</h4>
                  <p>12/A, Silk Avenue, New Delhi, 110001</p>
                </div>
              </div>
              <div className={styles.item}>
                <Clock size={20} className={styles.icon} />
                <div>
                  <h4>Brewing Hours</h4>
                  <p>Mon - Sun: 09:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className={styles.item}>
                <Phone size={20} className={styles.icon} />
                <div>
                  <h4>Private Concierge</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className={styles.item}>
                <Mail size={20} className={styles.icon} />
                <div>
                  <h4>Inquiries</h4>
                  <p>hello@silkandscoop.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Premium Form */}
          <div className={styles.formBox}>
            <span className={styles.secTitle}>SEND A NOTE</span>
            <h3>Reservation & Inquiries</h3>
            <form>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
              </div>
              <textarea placeholder="How can we craft your experience?" rows="4"></textarea>
              <button type="submit" className={styles.submitBtn}>SEND INQUIRY</button>
            </form>
          </div>

        </div>
      </section>

      {/* Map Teaser Section */}
      {/* <section className={styles.mapSection}>
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapOverlay}>
            <p>OPENING GOOGLE MAPS</p>
          </div>
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" alt="Map" />
        </div>
      </section> */}
    </main>
  );
};

export default ContactPage;