"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import styles from './Navbar.module.scss';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mounted, setMounted] = useState(false); // Hydration fix
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true); // Component load hote hi true hoga
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collection', href: '/collection' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }, // Fixed base path
  ];

  // Agar mounted nahi hai toh khali div dikhao (Hydration error se bachne ke liye)
  if (!mounted) return <div className={styles.navbarPlaceholder} />;

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>

        {/* Left: Branding */}
        <Link href="/" className={styles.logo}>
          <img
            src="/logo2.png" // Ye seedha public folder se uthayega
            alt="Silk & Scoop Logo"
            className={styles.logoImg}
          />
        </Link>

        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={pathname === link.href ? styles.active : ""}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div layoutId="underline" className={styles.underline} />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button className={styles.cartBtn} aria-label="Cart">
            <ShoppingBag size={22} />
            <span className={styles.cartCount}>0</span>
          </button>

          <button
            className={styles.menuToggle}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle Menu"
          >
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={styles.mobileOverlay}
          >
            <ul className={styles.mobileLinks}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} onClick={() => setMobileMenu(false)}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;