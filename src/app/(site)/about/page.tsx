import styles from './about.module.css';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { getPartnersQuery } from '@/sanity/lib/queries';

export const metadata = {
  title: 'About Us | Afritech Code Haus',
  description: 'Learn about Afritech Code Haus, our mission, vision, and the team driving technological innovation and youth empowerment in Africa.',
};

export const revalidate = 60;

export default async function About() {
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
          <h1>About <span className="text-gradient">AfriTech Code Haus</span></h1>
          <p>
            We are a technology engineering firm and an innovation ecosystem, delivering professional software solutions while actively developing Africa's next generation of tech talent.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Who We Are</h2>
            <p>
              Afritech Code Haus is a technology partner for businesses, governments, and NGOs. We specialize in building reliable software and embedded systems that solve real-world problems. But we are more than just an engineering firm-we are a comprehensive innovation ecosystem.
            </p>
            <p>
              We operate with a dual focus: delivering high-quality technical solutions for our clients today, while running hands-on youth programs like the Afritech Young Innovators and our annual Summit to train the leaders of tomorrow. By combining professional services with community empowerment, we help our partners achieve their goals and create lasting positive change across Africa.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.bgSurface}`} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.card}>
              <h2>Our Mission</h2>
              <p>
                To provide world-class software and embedded systems engineering while empowering African youth with the skills to innovate, build, and transform their communities.
              </p>
            </div>
            <div className={styles.card}>
              <h2>Our Vision</h2>
              <p>
                To be the leading catalyst for technological advancement across the continent, recognized for both our engineering excellence and our impact on future generations.
              </p>
            </div>
            <div className={styles.card}>
              <h2>Core Values</h2>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem', color: 'var(--color-text-muted)' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Excellence in Engineering</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Empowering the Youth</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Sustainable Innovation</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Integrity & Collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Our Ecosystem</h2>
            <p>
              Afritech Code Haus operates as a single, unified ecosystem. While our core business is delivering enterprise-grade engineering solutions, we seamlessly integrate our youth empowerment arm, the Afritech Young Innovators, and our environmental commitment, the Tree Planting CSR. The Young African Innovators Summit serves as the pinnacle event bringing this entire ecosystem together.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.bgSurface}`} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Leadership Team</h2>
            <p>Meet the minds behind Afritech Code Haus.</p>
          </div>

          <div className={styles.teamGrid}>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}><Image src="/images/ceo_portrait_1783437192407.png" alt="Jane Doe, Founder & CEO" width={300} height={300} style={{ objectFit: 'cover', width: '100%', height: '100%' }} /></div>
              <div className={styles.memberName}>Jane Doe</div>
              <div className={styles.memberRole}>Founder & CEO</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}><Image src="/images/engineer_portrait_1783437228795.png" alt="John Smith, Head of Engineering" width={300} height={300} style={{ objectFit: 'cover', width: '100%', height: '100%' }} /></div>
              <div className={styles.memberName}>John Smith</div>
              <div className={styles.memberRole}>Head of Engineering</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}><Image src="/images/director_portrait_1783437243590.png" alt="Alice Johnson, Director, Young Innovators" width={300} height={300} style={{ objectFit: 'cover', width: '100%', height: '100%' }} /></div>
              <div className={styles.memberName}>Alice Johnson</div>
              <div className={styles.memberRole}>Director, Young Innovators</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}><Image src="/images/embedded_lead_portrait_1783437258478.png" alt="Michael Brown, Lead Embedded Systems" width={300} height={300} style={{ objectFit: 'cover', width: '100%', height: '100%' }} /></div>
              <div className={styles.memberName}>Michael Brown</div>
              <div className={styles.memberRole}>Lead Embedded Systems</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>Our Partners</h2>
            <p>We work with leading organizations to amplify our impact across Africa.</p>
            <div className={styles.sponsorsGrid}>
              {allPartners && allPartners.length > 0 ? (
                allPartners.map((partner: any) => (
                  partner.logoUrl && (
                    <Image key={partner._id} src={partner.logoUrl} alt={partner.name} width={180} height={90} className={styles.sponsorImage} />
                  )
                ))
              ) : (
                fallbackPartners.map((img, idx) => (
                  <Image key={idx} src={img} alt={`Partner ${idx + 1}`} width={180} height={90} className={styles.sponsorImage} />
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
