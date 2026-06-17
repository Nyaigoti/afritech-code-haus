import Link from 'next/link';
import { Button } from '../Button/Button';
import styles from './Navbar.module.css';

export function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          AFRITECH <span className={styles.logoAccent}>CODE HAUS</span>
        </Link>
        
        <ul className={styles.navLinks}>
          <li><Link href="/" className={styles.navLink}>Home</Link></li>
          <li><Link href="/about" className={styles.navLink}>About Us</Link></li>
          <li><Link href="/solutions" className={styles.navLink}>Solutions</Link></li>
          <li><Link href="/young-innovators" className={styles.navLink}>Young Innovators</Link></li>
          <li><Link href="/summit" className={styles.navLink}>Summit</Link></li>
        </ul>

        <div className={styles.navActions}>
          <Button href="/contact" variant="primary">Contact Us</Button>
        </div>
      </div>
    </nav>
  );
}
