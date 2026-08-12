import styles from './csr.module.css';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { getGalleryQuery, getStatsQuery } from '@/sanity/lib/queries';

export const metadata = {
  title: 'Tree Planting CSR | Afritech Code Haus',
  description: 'Our commitment to environmental sustainability through the Afritech Tree Planting initiative.',
};

export const revalidate = 60;

export default async function CSR() {
  const gallery = await client.fetch(getGalleryQuery('csr'));
  const stats = await client.fetch(getStatsQuery('csr'));

  const fallbackStats = [
    { _id: 's1', value: '10,000+', title: 'Trees Planted' },
    { _id: 's2', value: '15', title: 'Communities Impacted' },
    { _id: 's3', value: '500+', title: 'Volunteers Engaged' },
  ];

  const displayStats = stats && stats.length > 0 ? stats : fallbackStats;

  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>AfriTech <span style={{ color: '#22c55e' }}>Tree Planting Day</span></h1>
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
            {displayStats.map((stat: any) => (
              <div key={stat._id} className={styles.statCard}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.title}</div>
              </div>
            ))}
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
            {(gallery && gallery.length > 0 ? gallery : [
              { _id: 'fg1', imageUrl: '/images/csr_gallery1.png', title: 'Community Tree Planting Day' },
              { _id: 'fg2', imageUrl: '/images/csr_about.png', title: 'Student Reforestation Workshop' },
              { _id: 'fg3', imageUrl: '/images/csr_activities.png', title: 'Planting Native Saplings' },
              { _id: 'fg4', imageUrl: '/images/csr_why_trees.png', title: 'Greening Schools & Local Communities' },
            ]).map((item: any) => (
              <div key={item._id} className={styles.galleryImage} style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', height: '260px' }}>
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.title || 'CSR Tree Planting Event'}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />
                )}
              </div>
            ))}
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
