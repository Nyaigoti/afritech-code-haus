import styles from './impact.module.css';
import { TestimonialCarousel } from '@/components/TestimonialCarousel/TestimonialCarousel';
export const metadata = {
  title: 'Impact | Afritech Code Haus',
  description: 'Measuring our footprint across education, innovation, community, and the environment.',
};

export default function Impact() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>Our <span className="text-gradient">Impact</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            Our success is measured by the lives we touch, the students we inspire, and the communities we uplift.
          </p>
        </div>
      </header>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className={styles.testimonialGrid}>
            <div className={styles.testimonialCard}>
              <h3 style={{ textAlign: 'center' }}>Education Impact</h3>
              <p>We've reached over 5,000 learners across 120 schools to date, and we are continuously expanding our reach to introduce even more students to critical STEM skills and hands-on engineering experiences.</p>
            </div>
            <div className={styles.testimonialCard}>
              <h3 style={{ textAlign: 'center' }}>Innovation Impact</h3>
              <p>Our students have built and prototyped over 50 functional IoT and software solutions addressing real local challenges, with new, innovative projects constantly in active development.</p>
            </div>
            <div className={styles.testimonialCard}>
              <h3 style={{ textAlign: 'center' }}>Community Impact</h3>
              <p>Our enterprise solutions currently streamline operations for dozens of local businesses and NGOs, and our team remains dedicated to continually driving economic efficiency and sustainable growth.</p>
            </div>
            <div className={styles.testimonialCard}>
              <h3 style={{ textAlign: 'center' }}>Environmental Impact</h3>
              <p>We have successfully planted over 10,000 trees across 15 communities, and through our ongoing tree-planting initiatives, we continue to actively contribute to daily reforestation and carbon offset efforts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>Impact in Their Voices</h2>
          </div>
          <div className={styles.testimonialGrid}>
             <div className={styles.testimonialCard}>
                <p className={styles.quote}>"I draw my inspiration from Alexander Graham Bell. He was a Scottish-born Canadian-American inventor, scientist, and engineer who is credited with patenting the first practical telephone. He also co-founded the American Telephone and Telegraph Company. I would like to improve on existing innovations, and create a remote finder. A solution to how often we lose the remote and can’t find it"</p>
                <div className={styles.author}>
                  <div className={styles.authorAvatar} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary)' }}>F</div>
                  <div>
                    <div className={styles.authorName}>Faustina</div>
                    <div className={styles.authorRole}>Student</div>
                  </div>
                </div>
             </div>
             <div className={styles.testimonialCard}>
                <p className={styles.quote}>"I draw my inspiration from Kathleen Booth, a british computer scientist and mathematician who wrote the first assembly language, designed the assembler and autocode... as a girl I look up to her to be able to provide solutions in the society. I want to create a robot that assists learners and be part of solving social problems like Femicide."</p>
                <div className={styles.author}>
                  <div className={styles.authorAvatar} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary)' }}>G</div>
                  <div>
                    <div className={styles.authorName}>Gracious Muthoni</div>
                    <div className={styles.authorRole}>Student</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Testimonials</h2>
            <p>Voices from our ecosystem.</p>
          </div>
          
          <TestimonialCarousel />
        </div>
      </section>

    </>
  );
}
