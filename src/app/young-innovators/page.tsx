import styles from './young-innovators.module.css';
import { Button } from '@/components/Button/Button';

export const metadata = {
  title: 'Young Innovators | Afritech Code Haus',
  description: 'Empowering the next generation of African problem solvers through hands-on engineering, software development, and innovation programs.',
};

export default function YoungInnovators() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <h1>Afritech <span className="text-gradient">Young Innovators</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            Transforming students into creators, problem solvers, and the future tech leaders of Africa through hands-on, practical engineering education.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Why Young Innovators</h2>
            <p>
              Africa's future depends on the ability of its youth to create technology, not just consume it. The Afritech Young Innovators program was established to bridge the gap between theoretical schooling and real-world engineering, giving students the tools to build their own future.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Learning Philosophy</h2>
            <p>
              We believe in project-based learning focused on local impact. Our methodology follows a simple but powerful cycle:
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem', fontSize: '1.5rem', fontWeight: 'bold', alignItems: 'center' }}>
              <span className={styles.philosophyTag}>Community Problem</span> ➔
              <span className={styles.philosophyTag}>Solution</span> ➔
              <span className={styles.philosophyTag}>Prototype</span> ➔
              <span className={styles.philosophyTag}>Presentation</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center">
            <h2>The Learning Journey</h2>
            <p>A structured path from curiosity to mastery.</p>
          </div>

          <div className={styles.grid}>
            <div className={styles.phaseCard}>
              <div className={styles.phaseNumber}>01</div>
              <h3>Foundations</h3>
              <p>Introduction to computational thinking, basic electronics, and the fundamentals of coding.</p>
            </div>
            <div className={styles.phaseCard}>
              <div className={styles.phaseNumber}>02</div>
              <h3>Embedded Systems</h3>
              <p>Hands-on projects using microcontrollers and sensors to interact with the physical world.</p>
            </div>
            <div className={styles.phaseCard}>
              <div className={styles.phaseNumber}>03</div>
              <h3>Problem Solving</h3>
              <p>Identifying real community challenges and designing technological solutions.</p>
            </div>
            <div className={styles.phaseCard}>
              <div className={styles.phaseNumber}>04</div>
              <h3>Build & Test</h3>
              <p>Prototyping solutions using modern software frameworks and hardware tools.</p>
            </div>
            <div className={styles.phaseCard}>
              <div className={styles.phaseNumber}>05</div>
              <h3>Presentation</h3>
              <p>Pitching the final product to peers, mentors, and industry experts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Student Projects</h2>
            <p>Explore some of the incredible solutions built by our students.</p>
          </div>
          <div className={styles.grid}>
            <div className={styles.phaseCard}>[Project 1 Placeholder]</div>
            <div className={styles.phaseCard}>[Project 2 Placeholder]</div>
            <div className={styles.phaseCard}>[Project 3 Placeholder]</div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>School Participation</h2>
            <p>
              We partner with forward-thinking schools to integrate our curriculum into their STEM programs. Equip your students with industry-relevant skills today.
            </p>
            <Button href="/contact?inquiry=school" variant="secondary">Partner Your School</Button>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center">
            <h2>Gallery</h2>
            <p>Our innovators in action.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
            <div style={{ background: 'var(--color-background)', height: '150px', borderRadius: '8px' }}>[Image]</div>
            <div style={{ background: 'var(--color-background)', height: '150px', borderRadius: '8px' }}>[Image]</div>
            <div style={{ background: 'var(--color-background)', height: '150px', borderRadius: '8px' }}>[Image]</div>
            <div style={{ background: 'var(--color-background)', height: '150px', borderRadius: '8px' }}>[Image]</div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Frequently Asked Questions</h2>
            <div style={{ textAlign: 'left', marginTop: '2rem' }}>
              <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
                <strong>Who can join the program?</strong>
                <p style={{ marginTop: '0.5rem', marginBottom: '0' }}>Students aged 10-18 from participating schools or our independent bootcamps.</p>
              </div>
              <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--color-surface)', borderRadius: '8px' }}>
                <strong>Do students need prior coding experience?</strong>
                <p style={{ marginTop: '0.5rem', marginBottom: '0' }}>No, our Foundations phase is designed for complete beginners.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
