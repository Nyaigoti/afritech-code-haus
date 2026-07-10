import styles from './csr.module.css';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
export const metadata = {
  title: 'Tree Planting CSR | Afritech Code Haus',
  description: 'Our commitment to environmental sustainability through the Afritech Tree Planting initiative.',
};

export default function CSR() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>Tree Planting <span style={{ color: '#22c55e' }}>Day</span></h1>
          <div style={{ fontSize: '2.5rem', color: '#22c55e', marginBottom: '1rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>#TreesForSTEM</div>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            Building a sustainable future. We believe that technological innovation must go hand-in-hand with environmental responsibility.
          </p>
        </div>
      </header>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className={styles.splitSection}>
            <div>
              <h2>About the Program</h2>
              <p>
                The Afritech Tree Planting initiative is our annual CSR commitment to offsetting our carbon footprint and contributing to reforestation efforts. We mobilize our team, students, and partners to plant trees in areas affected by deforestation.
              </p>
            </div>
            <div className={styles.splitImage}>
              <Image src="/images/csr_about.png" alt="About the Program" width={600} height={400} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.splitSection}>
            <div className={styles.splitImage}>
              <Image src="/images/csr_why_trees.png" alt="Why Trees Matter" width={600} height={400} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
            </div>
            <div>
              <h2>Why Trees Matter</h2>
              <p>
                Trees are the lungs of our planet. They combat climate change by absorbing carbon dioxide, prevent soil erosion, support local biodiversity, and provide sustainable livelihoods for communities. As an engineering firm building the future, we have a duty to ensure that future is green.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className={styles.splitSection}>
            <div>
              <h2>Activities</h2>
              <p>
                Our Tree Planting Day includes hands-on planting sessions, environmental education workshops for young innovators, and community engagement exercises to ensure long-term care for the planted saplings.
              </p>
            </div>
            <div className={styles.splitImage}>
              <Image src="/images/csr_activities.png" alt="Activities" width={600} height={400} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>Impact Statistics</h2>
          </div>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>10,000+</div>
              <div className={styles.statLabel}>Trees Planted</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>15</div>
              <div className={styles.statLabel}>Communities Impacted</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>500+</div>
              <div className={styles.statLabel}>Volunteers Engaged</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Gallery</h2>
            <p>Moments from our recent tree planting days.</p>
          </div>
          
          <div className={styles.galleryGrid}>
            <div className={styles.galleryImage}>[Image Placeholder]</div>
            <div className={styles.galleryImage}>[Image Placeholder]</div>
            <div className={styles.galleryImage}>[Image Placeholder]</div>
            <div className={styles.galleryImage}>[Image Placeholder]</div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Become a Partner</h2>
            <p style={{ marginBottom: '2rem' }}>
              We invite corporate partners, NGOs, and volunteers to join our next tree planting event. Let's green our communities together.
            </p>
            <Button href="/contact?inquiry=csr-partner" variant="primary">Become a CSR Partner</Button>
          </div>
        </div>
      </section>
    </>
  );
}
