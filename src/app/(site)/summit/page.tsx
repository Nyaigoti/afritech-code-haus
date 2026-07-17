import styles from './summit.module.css';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { getPartnersQuery } from '@/sanity/lib/queries';

export const metadata = {
  title: 'Young African Innovators Summit | Afritech Code Haus',
  description: 'The premier platform showcasing youth innovation, technology solutions, and engineering excellence across the continent.',
};

export const revalidate = 60;

export default async function Summit() {
  const allPartners = await client.fetch(getPartnersQuery());
  const fallbackPartners = [
    '/images/partners/partner1.jpeg',
    '/images/partners/partner2.jpeg',
    '/images/partners/partner3.jpeg',
    '/images/partners/partner4.jpeg',
    '/images/partners/partner5.jpeg',
  ];

  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(255,107,0,0.1)', color: 'var(--color-secondary)', borderRadius: '100px', marginBottom: '1rem', fontWeight: 'bold' }}>Upcoming: Summit 2026</div>
          <h1>Young African <br/><span className="text-gradient">Innovators Summit</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            A premier continental platform where the brightest young minds converge to showcase their technology solutions, compete for funding, and connect with industry leaders.
          </p>
        </div>
      </header>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>About the Summit</h2>
            <p>
              The Young African Innovators Summit is an annual event hosted by Afritech Code Haus. It brings together student teams from our programs and across the region to present software and embedded systems projects that address critical local challenges in agriculture, health, education, and sustainability.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--color-primary)' }}>Theme</h2>
            <h3 style={{ fontStyle: 'italic', fontSize: '2rem' }}>"What Could Our Children Build If We Gave Them the Chance?"</h3>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Summit Structure</h2>
          </div>
          <div className={styles.grid}>
            <div className={styles.categoryCard}>
              <h3>Innovation Hall</h3>
              <p>Interactive exhibitions of student-built hardware and software projects.</p>
            </div>
            <div className={styles.categoryCard}>
              <h3>Project Showcase</h3>
              <p>Live demonstrations and deep dives into the technical architecture of solutions.</p>
            </div>
            <div className={styles.categoryCard}>
              <h3>Future Builders Arena</h3>
              <p>Pitch competitions where teams present to investors and industry leaders.</p>
            </div>
            <div className={styles.categoryCard}>
              <h3>Awards Ceremony</h3>
              <p>Celebrating excellence, creativity, and the most impactful solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>Competition Categories</h2>
            <p>Innovators compete across diverse fields of technology.</p>
          </div>
          
          <div className={styles.grid}>
            <div className={styles.categoryCard}>
              <div className={styles.icon}>🌱</div>
              <h3>AgriTech</h3>
              <p>Solutions improving farming efficiency, crop monitoring, and sustainable agriculture.</p>
            </div>
            <div className={styles.categoryCard}>
              <div className={styles.icon}>🏥</div>
              <h3>HealthTech</h3>
              <p>Hardware and software addressing healthcare access, diagnostics, and well-being.</p>
            </div>
            <div className={styles.categoryCard}>
              <div className={styles.icon}>📚</div>
              <h3>EdTech</h3>
              <p>Platforms and devices that enhance the learning experience and educational outcomes.</p>
            </div>
            <div className={styles.categoryCard}>
              <div className={styles.icon}>♻️</div>
              <h3>EcoTech</h3>
              <p>Environmental solutions, smart waste management, and clean energy innovations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Our Sponsors</h2>
            <p>We thank the organizations making this platform possible.</p>
            <div className={styles.sponsorsGrid}>
              {allPartners && allPartners.length > 0 ? (
                allPartners.map((partner: any) => (
                  partner.logoUrl && (
                    <Image key={partner._id} src={partner.logoUrl} alt={partner.name} width={180} height={90} style={{ objectFit: 'contain', width: '180px', height: '90px' }} />
                  )
                ))
              ) : (
                fallbackPartners.map((img, idx) => (
                  <Image key={idx} src={img} alt={`Sponsor ${idx + 1}`} width={180} height={90} style={{ objectFit: 'contain', width: '180px', height: '90px' }} />
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.ctaSection}>
            <h2>Registration</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
              Whether you are a student team ready to pitch, a school wanting to attend, or a corporate partner looking to sponsor the next generation of tech leaders, we welcome you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button href="/contact?inquiry=summit-participant" variant="primary">Register as Participant</Button>
              <Button href="/contact?inquiry=summit-sponsor" variant="secondary">Become a Sponsor</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
