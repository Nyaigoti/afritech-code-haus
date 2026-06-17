import { Button } from '@/components/Button/Button';
import styles from './page.module.css';

export default function Home() {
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
              Afritech Code Haus is an innovation-driven technology company dedicated to shaping the future of Africa through cutting-edge engineering and youth empowerment. Our mission is to bridge the gap between technology and community development, fostering a new generation of leaders.
            </p>
            <p>
              Our vision is to be the premier catalyst for technological advancement and innovation across the continent, building sustainable solutions that matter.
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
            <div className={styles.projectCard}>
              <div className={styles.projectImage}>[Smart Irrigation System]</div>
              <div className={styles.projectInfo}>
                <h3>AgriTech IoT</h3>
                <p>An embedded systems solution for automated farm monitoring and irrigation.</p>
              </div>
            </div>
            
            <div className={styles.projectCard}>
              <div className={styles.projectImage}>[School Management App]</div>
              <div className={styles.projectInfo}>
                <h3>EduPortal App</h3>
                <p>A comprehensive mobile app connecting parents, teachers, and students.</p>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectImage}>[Student Project]</div>
              <div className={styles.projectInfo}>
                <h3>Eco-Bin (Student Built)</h3>
                <p>A smart waste sorting bin built by young innovators during the summer boot camp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.partners}`}>
        <div className="container">
          <div className="text-center">
            <h2>Our Partners & Sponsors</h2>
            <p>Collaborating with industry leaders to drive change.</p>
          </div>
          
          <div className={styles.partnersGrid}>
            <div className={styles.partnerLogo}>Partner A</div>
            <div className={styles.partnerLogo}>University B</div>
            <div className={styles.partnerLogo}>Tech Sponsor C</div>
            <div className={styles.partnerLogo}>NGO D</div>
            <div className={styles.partnerLogo}>Corporate E</div>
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
