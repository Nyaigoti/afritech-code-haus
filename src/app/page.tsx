import { Button } from '@/components/Button/Button';
import styles from './page.module.css';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export const revalidate = 60; // Revalidate the page every 60 seconds

export default async function Home() {
  // Fetch from Sanity
  const sanityProjects = await client.fetch(groq`*[_type == "project"][0...3]{
    _id,
    title,
    description,
    "imageUrl": image.asset->url,
    category
  }`);

  const sanityPartners = await client.fetch(groq`*[_type == "partner"]{
    _id,
    name,
    "logoUrl": logo.asset->url,
    website
  }`);

  // Fallback data if Sanity is empty
  const fallbackProjects = [
    {
      _id: 'fallback_1',
      title: 'AgriTech IoT',
      description: 'An embedded systems solution for automated farm monitoring and irrigation.',
      imageUrl: '/images/smart_irrigation_1783437546554.png'
    },
    {
      _id: 'fallback_2',
      title: 'Bee Hive Monitor',
      description: 'An ESP32-based system tracking hive temperature and humidity, transmitting data remotely via GPRS/MQTT.',
      imageUrl: '/images/bee_hive_monitor.png'
    },
    {
      _id: 'fallback_3',
      title: 'Air Quality Monitor',
      description: 'An IoT device monitoring temperature, humidity, and gas levels, with real-time syncing to the Blynk platform.',
      imageUrl: '/images/air_quality_monitor.png'
    }
  ];

  const fallbackPartners = [
    { _id: 'p1', logoUrl: '/images/partners/partner1.jpeg', name: 'Partner 1' },
    { _id: 'p2', logoUrl: '/images/partners/partner2.jpeg', name: 'Partner 2' },
    { _id: 'p3', logoUrl: '/images/partners/partner3.jpeg', name: 'Partner 3' },
    { _id: 'p4', logoUrl: '/images/partners/partner4.jpeg', name: 'Partner 4' },
    { _id: 'p5', logoUrl: '/images/partners/partner5.jpeg', name: 'Partner 5' },
  ];

  const displayProjects = sanityProjects && sanityProjects.length > 0 ? sanityProjects : fallbackProjects;
  const displayPartners = sanityPartners && sanityPartners.length > 0 ? sanityPartners : fallbackPartners;
  const carouselPartners = [...displayPartners, ...displayPartners]; // duplicate for smooth scrolling

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <h1>Building Technology Solutions and Developing <span className="text-gradient">Future Innovators</span></h1>
          <p className={styles.heroSubtitle}>
            Afritech Code Haus delivers software and embedded systems solutions while empowering young innovators to solve real-world challenges.
          </p>
          <div className={styles.heroActions}>
            <Button href="/solutions" variant="primary">Explore Solutions</Button>
            <Button href="/young-innovators" variant="secondary">Discover Young Innovators</Button>
          </div>
        </div>
      </section>

      <section className={`section ${styles.whoWeAre}`}>
        <div className="container">
          <div className={styles.whoWeAreContent}>
            <h2>Who We Are</h2>
            <p>
              Afritech Code Haus is a technology engineering firm and an innovation ecosystem. We build reliable software and embedded systems for businesses and governments, while simultaneously running programs that train and empower Africa's next generation of tech innovators.
            </p>
            <p>
              By combining professional technical services with youth development initiatives, we help organizations solve complex challenges today while investing in the talent of tomorrow.
            </p>
            <div className={styles.tagline}>Innovate. Build. Transform.</div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.ecosystem}`}>
        <div className="container">
          <div className="text-center">
            <h2>Our Ecosystem</h2>
            <p>Innovate. Build. Transform.</p>
          </div>
          
          <div className={styles.ecosystemGrid}>
            <div className={`glass-panel ${styles.ecosystemCard}`}>
              <div className={styles.ecosystemIcon}>⚙️</div>
              <h3>Engineering Solutions</h3>
              <p>Custom software and embedded systems for enterprise and individuals.</p>
            </div>
            
            <div className={`glass-panel ${styles.ecosystemCard}`}>
              <div className={styles.ecosystemIcon}>💡</div>
              <h3>Young Innovators</h3>
              <p>Empowering the next generation of African problem solvers.</p>
            </div>
            
            <div className={`glass-panel ${styles.ecosystemCard}`}>
              <div className={styles.ecosystemIcon}>🏆</div>
              <h3>Innovators Summit</h3>
              <p>The premier platform showcasing youth innovation across the continent.</p>
            </div>

            <div className={`glass-panel ${styles.ecosystemCard}`}>
              <div className={styles.ecosystemIcon}>🌳</div>
              <h3>Tree Planting CSR</h3>
              <p>Building a sustainable future through environmental responsibility.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center">
            <h2>What We Do</h2>
            <p>Comprehensive technology services to accelerate your growth.</p>
          </div>

          <div className={styles.solutionsGrid}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3>Software Solutions</h3>
              <p style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>We build scalable and secure applications tailored to your business needs.</p>
              <ul style={{ listStyle: 'none', paddingLeft: '1rem', color: 'var(--color-text-muted)' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Management systems</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Mobile applications</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Web platforms</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Customer portals</li>
              </ul>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3>Embedded Systems</h3>
              <p style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>Intelligent hardware solutions bridging the physical and digital worlds.</p>
              <ul style={{ listStyle: 'none', paddingLeft: '1rem', color: 'var(--color-text-muted)' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Smart monitoring devices</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Automation systems</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Sensor-based solutions</li>
              </ul>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <h3>Custom Technology</h3>
              <p style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>Need something unique? Let us design and build a tailored solution from scratch.</p>
              <Button href="/contact" variant="secondary">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.metrics}`}>
        <div className="container">
          <div className={styles.metricsGrid}>
            <div>
              <div className={styles.metricValue}>5k+</div>
              <div className={styles.metricLabel}>Learners Reached</div>
            </div>
            <div>
              <div className={styles.metricValue}>120+</div>
              <div className={styles.metricLabel}>Schools Engaged</div>
            </div>
            <div>
              <div className={styles.metricValue}>50+</div>
              <div className={styles.metricLabel}>Projects Built</div>
            </div>
            <div>
              <div className={styles.metricValue}>10k+</div>
              <div className={styles.metricLabel}>Trees Planted</div>
            </div>
            <div>
              <div className={styles.metricValue}>500+</div>
              <div className={styles.metricLabel}>Summit Participants</div>
            </div>
            <div>
              <div className={styles.metricValue}>20+</div>
              <div className={styles.metricLabel}>Partners Onboarded</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center">
            <h2>Featured Projects</h2>
            <p>A glimpse into our recent client solutions and student innovations.</p>
          </div>
          
          <div className={styles.projectsGrid}>
            {displayProjects.map((project: any) => (
              <div key={project._id} className={styles.projectCard}>
                <div className={styles.projectImage}>
                  <Image src={project.imageUrl} alt={project.title} width={400} height={200} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                </div>
                <div className={styles.projectInfo}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.partners}`}>
        <div className="container">
          <div className="text-center">
            <h2>Our Partners & Sponsors</h2>
            <p>Collaborating with industry leaders to drive change.</p>
          </div>
          
          <div className={styles.carouselContainer}>
            <div className={styles.carouselTrack}>
              {carouselPartners.map((partner: any, idx: number) => (
                <div key={`${partner._id}-${idx}`} className={styles.partnerLogo}>
                  <Image src={partner.logoUrl} alt={partner.name} width={150} height={80} style={{ objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.contactCTA}`}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Ready to Transform Your Ideas into Reality?</h2>
            <p style={{ marginBottom: '2rem' }}>Whether you need a custom engineering solution, want to sponsor a young innovator, or partner with us for our next summit, we'd love to hear from you.</p>
            <Button href="/contact" variant="primary">Get in Touch</Button>
          </div>
        </div>
      </section>
    </>
  );
}
