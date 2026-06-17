import styles from './about.module.css';

export const metadata = {
  title: 'About Us | Afritech Code Haus',
  description: 'Learn about Afritech Code Haus, our mission, vision, and the team driving technological innovation and youth empowerment in Africa.',
};

export default function About() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>About <span className="text-gradient">Afritech</span></h1>
          <p>
            We are an innovation ecosystem combining professional engineering solutions with empowering youth programs to build the future of Africa.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Our Story</h2>
            <p>
              Afritech Code Haus was founded with a single, powerful idea: that Africa's future will be built by those who can harness technology to solve local and global challenges. What started as a dedicated software and embedded systems engineering firm has evolved into a comprehensive ecosystem. We realized that while we could build the solutions of today, we also needed to cultivate the innovators of tomorrow.
            </p>
            <p>
              Today, Afritech operates as a dual-engine organization. On one side, we deliver enterprise-grade engineering solutions for businesses, governments, and NGOs. On the other, we run the Afritech Young Innovators program and the Young African Innovators Summit, investing directly in the next generation.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.bgSurface}`} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.icon}>🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide world-class software and embedded systems engineering while empowering African youth with the skills to innovate, build, and transform their communities.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>👁️</div>
              <h3>Our Vision</h3>
              <p>
                To be the leading catalyst for technological advancement across the continent, recognized for both our engineering excellence and our impact on future generations.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>💎</div>
              <h3>Core Values</h3>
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
          <div className="text-center">
            <h2>Leadership Team</h2>
            <p>Meet the minds behind Afritech Code Haus.</p>
          </div>
          
          <div className={styles.teamGrid}>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}>[Photo]</div>
              <div className={styles.memberName}>Jane Doe</div>
              <div className={styles.memberRole}>Founder & CEO</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}>[Photo]</div>
              <div className={styles.memberName}>John Smith</div>
              <div className={styles.memberRole}>Head of Engineering</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}>[Photo]</div>
              <div className={styles.memberName}>Alice Johnson</div>
              <div className={styles.memberRole}>Director, Young Innovators</div>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberImage}>[Photo]</div>
              <div className={styles.memberName}>Michael Brown</div>
              <div className={styles.memberRole}>Lead Embedded Systems</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
