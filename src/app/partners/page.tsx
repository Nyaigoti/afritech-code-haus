import styles from '../impact/impact.module.css';
import Image from 'next/image';
export const metadata = {
  title: 'Partners | Afritech Code Haus',
  description: 'We are proud to collaborate with organizations that share our vision.',
};

export default function Partners() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>Our <span className="text-gradient">Partners</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            Collaboration is at the heart of the Afritech ecosystem. We work with leading organizations to drive technological advancement and youth empowerment.
          </p>
        </div>
      </header>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          
          <div style={{ marginBottom: '4rem' }}>
            <h3>Schools & Universities</h3>
            <div className={styles.partnerGrid}>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/school1.jpg" alt="DeKUT Innovators Club" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/school2.jpg" alt="Mwea Brethren Schools" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h3>Government & NGOs</h3>
            <div className={styles.partnerGrid}>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/gov1.jpg" alt="Government of Kenya" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/ngo1.jpg" alt="Lola Cater Foundation" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h3>Corporates & Sponsors</h3>
            <div className={styles.partnerGrid}>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/corp1.jpg" alt="Diamond Trust Bank" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
              <div className={styles.partnerLogo}>
                <Image src="/images/partners/corp2.jpg" alt="Oasis of Love Ministries Intl" width={180} height={90} style={{ objectFit: 'contain' }} />
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
