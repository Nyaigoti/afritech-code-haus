import Link from 'next/link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.column}>
            <h4>AFRITECH <span style={{color: 'var(--color-primary)'}}>CODE HAUS</span></h4>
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
              <li><Link href="/young-innovators">Young Innovators</Link></li>
              <li><Link href="/summit">Innovators Summit</Link></li>
              <li><Link href="/tree-planting">Tree Planting Day</Link></li>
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
