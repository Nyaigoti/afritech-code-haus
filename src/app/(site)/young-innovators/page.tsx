import styles from './young-innovators.module.css';
import { Button } from '@/components/Button/Button';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { getStudentProjectsQuery, getGalleryQuery } from '@/sanity/lib/queries';

export const metadata = {
  title: 'Young Innovators | Afritech Code Haus',
  description: 'Empowering the next generation of African problem solvers through hands-on engineering, software development, and innovation programs.',
};

export const revalidate = 60;

export default async function YoungInnovators() {
  const studentProjects = await client.fetch(getStudentProjectsQuery);
  const gallery = await client.fetch(getGalleryQuery('innovators'));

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
          <div className={styles.projectsGrid}>
            {studentProjects && studentProjects.length > 0 ? (
              studentProjects.map((project: any) => (
                <div key={project._id} className={styles.phaseCard} style={{ overflow: 'hidden', padding: 0 }}>
                  {project.imageUrl && (
                    <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                      <Image src={project.imageUrl} alt={project.title} fill style={{ objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginTop: '0' }}>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className={styles.phaseCard} style={{ overflow: 'hidden', padding: 0 }}>
                  <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                    <Image src="/images/projects/scratch_eco_warrior_v3.png" alt="Eco Warrior Sorting Game" fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginTop: '0' }}>Eco Warrior Sort</h3>
                    <p>A fun block-programmed game where players sort recycling into the correct bins. Teaches conditional logic and environmental awareness.</p>
                  </div>
                </div>
                <div className={styles.phaseCard} style={{ overflow: 'hidden', padding: 0 }}>
                  <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                    <Image src="/images/projects/scratch_space_math_v3.png" alt="Space Math Animation" fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginTop: '0' }}>Astro Math Explorer</h3>
                    <p>An interactive space animation. The rocket only launches when the user inputs the correct math answers, using Scratch variables and loops.</p>
                  </div>
                </div>
                <div className={styles.phaseCard} style={{ overflow: 'hidden', padding: 0 }}>
                  <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                    <Image src="/images/projects/scratch_virtual_pet_v3.png" alt="Virtual Pet Dog" fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginTop: '0' }}>Virtual Puppy Pet</h3>
                    <p>A 2D interactive pet simulation. The dog reacts to clicks and keyboard inputs with barks and animations. Uses event listeners and broadcast messages.</p>
                  </div>
                </div>
              </>
            )}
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
          <div className={styles.galleryGrid}>
            {(gallery && gallery.length > 0 ? gallery : [
              { _id: 'ig1', imageUrl: '/images/innovators_gallery1.png', title: 'IoT Robotics Workshop' },
              { _id: 'ig2', imageUrl: '/images/student_ecobin_1783437572685.png', title: 'Smart Eco Bin Prototype' },
              { _id: 'ig3', imageUrl: '/images/edu_portal_1783437559787.png', title: 'Interactive Learning Platform' },
              { _id: 'ig4', imageUrl: '/images/hardware_mockup_1783437179699.png', title: 'Embedded Systems Lab Session' },
            ]).map((item: any) => (
              <div key={item._id} className={styles.galleryImage} style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', height: '240px' }}>
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.title || 'Young Innovators in Action'}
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
