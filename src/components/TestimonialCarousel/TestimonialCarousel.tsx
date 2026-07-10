'use client';
import { useState, useEffect } from 'react';
import styles from './TestimonialCarousel.module.css';

const testimonials = [
  {
    quote: "I am happy to see, our learners have advanced so much in technological skills. Within a short period of time, they are able to create and also share that skills with others. They displayed their presentation to the parents and were able to explain the procedure with confidence. Congratulations to AfriTech team!",
    author: "Sister Ligie",
    role: "Director - Holy Family School"
  },
  {
    quote: "I am a happy man to see that our children now have a chance to catch up with children from developed countries like China. It has been my dream to see it happening in my community, and in addition, I now have an idea of how games and animations are created after seeing how the children are doing it",
    author: "Hon. Gudson Muchina",
    role: "Former MCA"
  },
  {
    quote: "We are thrilled to see our learners advance so rapidly in technological skills. Within weeks, they’re not only creating projects but also teaching others! Their confident presentations to parents, where they explained complex procedures with ease prove AfriTech’s transformative impact. Congratulations to the entire team",
    author: "Elizabeth Ngere",
    role: "Director of Finance & Sustainability - TVCA"
  },
  {
    quote: "Never once did I imagine that we would be having such a revolutionary thing in our school, where children are taking lead in technological spaces. We are pioneers in doing this in our region and I am happy about it. I am proud of our children and we will provide them with all the necessary support.",
    author: "Mr Kiragu",
    role: "Board Chairman - Holy Family School"
  },
  {
    quote: "I have seen how technology can improve our lives, especially as a senior citizen. All I urge is that they also be taught how to use technology ethically since we have to be very conscious of the negative aspect of it. We will support our children fully and we are glad that their holidays are being utilized in such a impactful way through the AfriTech team",
    author: "Parent",
    role: ""
  }
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setItemsPerView(1);
      } else {
        setItemsPerView(2);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
    }, 8000); 
    return () => clearInterval(interval);
  }, [maxIndex]);

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : maxIndex));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex < maxIndex ? prevIndex + 1 : 0));
  };

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselTrackWrapper}>
        <div 
          className={styles.carouselTrack}
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className={styles.testimonialCardWrapper}>
              <div className={styles.testimonialCard}>
                <p className={styles.quote}>"{t.quote}"</p>
                <div className={styles.author}>
                  <div className={styles.authorAvatar}>
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className={styles.authorName}>{t.author}</div>
                    {t.role && <div className={styles.authorRole}>{t.role}</div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className={styles.controls}>
        <button className={styles.navButton} onClick={goToPrev} aria-label="Previous testimonial">&#10094;</button>
        
        <div className={styles.indicators}>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button 
              key={i} 
              className={`${styles.indicator} ${i === currentIndex ? styles.activeIndicator : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button className={styles.navButton} onClick={goToNext} aria-label="Next testimonial">&#10095;</button>
      </div>
    </div>
  );
}
