import styles from './solutions.module.css';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';

export const metadata = {
  title: 'Engineering Solutions | Afritech Code Haus',
  description: 'Explore Afritech Code Haus engineering services including software development, embedded systems, and custom tech solutions for enterprise.',
};

export default function Solutions() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>Engineering <span className="text-gradient">Solutions</span></h1>
          <p>
            We deliver robust, scalable, and secure technology solutions. From complex enterprise software to intelligent embedded systems, we build the tools that drive your organization forward.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          
          <div className={styles.serviceBlock}>
            <div className={styles.serviceContent}>
              <h2>Software Development</h2>
              <p>
                Our software engineering team builds custom applications designed to streamline operations, engage customers, and scale with your business. We leverage modern frameworks to deliver high-performance, secure, and user-friendly products.
              </p>
              <ul className={styles.serviceList}>
                <li>Enterprise Management Systems (e.g., POS, ERP, CRM)</li>
                <li>Native & Cross-Platform Mobile Apps (e.g., e-commerce, logistics tracking)</li>
                <li>Scalable Web Platforms (e.g., SaaS, corporate platforms)</li>
                <li>Secure Customer Portals (e.g., client dashboards, student portals)</li>
                <li>API Development & Integration (e.g., payment gateways, SMS APIs)</li>
              </ul>
            </div>
            <div className={styles.serviceImage}><Image src="/images/software_mockup_1783437166929.png" alt="Software Interface Mockup" width={600} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '12px' }} /></div>
          </div>

          <div className={styles.serviceBlock}>
            <div className={styles.serviceContent}>
              <h2>Embedded Systems</h2>
              <p>
                Bridging the gap between hardware and software, our embedded systems solutions provide intelligent monitoring and control for the physical world. We design systems that are efficient, reliable, and perfectly tailored to your operational needs.
              </p>
              <ul className={styles.serviceList}>
                <li>Smart Monitoring & IoT Devices (e.g., fleet tracking, smart agriculture)</li>
                <li>Industrial Automation Systems (e.g., automated controllers, energy management)</li>
                <li>Sensor Integration & Analytics (e.g., remote telemetry, predictive maintenance)</li>
                <li>Custom Firmware Development (e.g., microcontroller programming, RTOS)</li>
                <li>Hardware Sourcing & Prototyping (e.g., component procurement, PCB design)</li>
              </ul>
            </div>
            <div className={styles.serviceImage}><Image src="/images/hardware_mockup_1783437179699.png" alt="Embedded Hardware Mockup" width={600} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '12px' }} /></div>
          </div>
          
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>Industries Served</h2>
            <p>Tailored technology solutions across key sectors.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '2rem', marginTop: '2rem', textAlign: 'center' }}>
            <div style={{ padding: '2rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏛️</div>
              <h3>Government</h3>
            </div>
            <div style={{ padding: '2rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🤝</div>
              <h3>NGOs</h3>
            </div>
            <div style={{ padding: '2rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎓</div>
              <h3>Education</h3>
            </div>
            <div style={{ padding: '2rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💼</div>
              <h3>Businesses/Corporate</h3>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Our Development Process</h2>
            <p>A proven methodology ensuring delivery of high-quality solutions.</p>
          </div>
          
          <div className={styles.processGrid}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>1</div>
              <h3>Discover</h3>
              <p style={{ fontSize: '0.9rem' }}>Understanding your requirements, challenges, and goals.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>2</div>
              <h3>Design</h3>
              <p style={{ fontSize: '0.9rem' }}>Architecting the solution and creating user-centric interfaces.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>3</div>
              <h3>Build</h3>
              <p style={{ fontSize: '0.9rem' }}>Agile development with rigorous testing and quality assurance.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>4</div>
              <h3>Deploy</h3>
              <p style={{ fontSize: '0.9rem' }}>Seamless implementation and integration into your environment.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>5</div>
              <h3>Support</h3>
              <p style={{ fontSize: '0.9rem' }}>Ongoing maintenance, monitoring, and future enhancements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.inquirySection}>
            <h2>Start Your Project Today</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
              Have a technology challenge that needs solving? Partner with Afritech Code Haus to build a solution that perfectly fits your needs.
            </p>
            <Button href="/contact?inquiry=tech" variant="primary">Request a Consultation</Button>
          </div>
        </div>
      </section>
    </>
  );
}
