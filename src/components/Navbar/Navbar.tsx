'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '../Button/Button';
import styles from './Navbar.module.css';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const togglePrograms = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsProgramsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProgramsOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image
            src="/images/afritech_logo.png"
            alt="Afritech Code Haus Logo"
            width={320}
            height={100}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>

        <button
          className={styles.mobileMenuBtn}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ''}`}></span>
        </button>

        <div className={`${styles.navContent} ${isMenuOpen ? styles.navContentOpen : ''}`}>
          <ul className={styles.navLinks}>
            <li>
              <Link href="/" className={styles.navLink} onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={styles.navLink} onClick={closeMenu}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/solutions" className={styles.navLink} onClick={closeMenu}>
                Solutions
              </Link>
            </li>
            <li className={`${styles.dropdown} ${isProgramsOpen ? styles.dropdownActive : ''}`}>
              <button
                type="button"
                className={styles.dropdownToggle}
                onClick={togglePrograms}
                aria-expanded={isProgramsOpen}
              >
                Programs <span className={styles.dropdownArrow}>{isProgramsOpen ? '▴' : '▾'}</span>
              </button>
              <ul className={`${styles.dropdownMenu} ${isProgramsOpen ? styles.dropdownMenuOpen : ''}`}>
                <li>
                  <Link href="/young-innovators" className={styles.dropdownItem} onClick={closeMenu}>
                    AfriTech Young Innovators
                  </Link>
                </li>
                <li>
                  <Link href="/summit" className={styles.dropdownItem} onClick={closeMenu}>
                    Young Innovators Summit
                  </Link>
                </li>
                <li>
                  <Link href="/csr" className={styles.dropdownItem} onClick={closeMenu}>
                    AfriTech Tree Planting Day
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/impact" className={styles.navLink} onClick={closeMenu}>
                Impact
              </Link>
            </li>
            <li>
              <Link href="/partners" className={styles.navLink} onClick={closeMenu}>
                Partners
              </Link>
            </li>
            <li>
              <Link href="/news" className={styles.navLink} onClick={closeMenu}>
                News & Updates
              </Link>
            </li>
          </ul>

          <div className={styles.navActions}>
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
