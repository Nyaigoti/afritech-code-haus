import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.column}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: '1rem', marginLeft: '-4rem' }}>
              <Image src="/images/afritech_logo.png" alt="Afritech Code Haus Logo" width={375} height={128} style={{ objectFit: 'contain' }} />
            </Link>
            <p>Innovate. Build. Transform.</p>
            <p>Delivering software and embedded systems solutions while empowering young innovators to solve real-world challenges.</p>
          </div>

          <div className={styles.column}>
            <h4>Quick Links</h4>
            <ul className={styles.links}>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/solutions">Engineering Solutions</Link></li>
              <li><Link href="/impact">Our Impact</Link></li>
              <li><Link href="/partners">Partners</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Programs</h4>
            <ul className={styles.links}>
              <li><Link href="/young-innovators">AfriTech Young Innovators</Link></li>
              <li><Link href="/summit">Young African Innovators Summit</Link></li>
              <li><Link href="/csr">Tree Planting Day</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Contact</h4>
            <ul className={styles.links}>
              <li>Email: info@afritechcodehaus.com</li>
              <li>Phone: +254 (0) 123 456 789</li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Afritech Code Haus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
