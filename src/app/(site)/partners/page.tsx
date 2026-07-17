import styles from '../impact/impact.module.css';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { getPartnersQuery } from '@/sanity/lib/queries';

export const metadata = {
  title: 'Partners | Afritech Code Haus',
  description: 'We are proud to collaborate with organizations that share our vision.',
};

export const revalidate = 60;

export default async function Partners() {
  const educationPartners = await client.fetch(getPartnersQuery('education'));
  const ngoPartners = await client.fetch(getPartnersQuery('ngo'));
  const corporatePartners = await client.fetch(getPartnersQuery('corporate'));

  const renderPartners = (partners: any[], fallbackImages: string[]) => {
    if (partners && partners.length > 0) {
      return partners.map((partner: any) => (
        <div key={partner._id} className={styles.partnerLogo}>
          {partner.logoUrl && (
            <Image src={partner.logoUrl} alt={partner.name} width={180} height={90} style={{ objectFit: 'contain', width: '180px', height: '90px' }} />
          )}
        </div>
      ));
    }
    return fallbackImages.map((img, idx) => (
      <div key={idx} className={styles.partnerLogo}>
        <Image src={img} alt="Partner" width={180} height={90} style={{ objectFit: 'contain', width: '180px', height: '90px' }} />
      </div>
    ));
  };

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
              {renderPartners(educationPartners, ['/images/partners/school1.jpg', '/images/partners/school2.jpg'])}
            </div>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h3>Government & NGOs</h3>
            <div className={styles.partnerGrid}>
              {renderPartners(ngoPartners, ['/images/partners/gov1.jpg', '/images/partners/ngo1.jpg'])}
            </div>
          </div>

          <div style={{ marginBottom: '4rem' }}>
            <h3>Corporates & Sponsors</h3>
            <div className={styles.partnerGrid}>
              {renderPartners(corporatePartners, ['/images/partners/corp1.jpg', '/images/partners/corp2.jpg'])}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
