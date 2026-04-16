"use client";

import { useState, useEffect } from 'react';
import styles from './ServicesCarousel.module.css';

const services = [
  { icon: '✨', title: 'Hair Color', desc: 'Global & Balayage' },
  { icon: '💧', title: 'Keratin Treatment', desc: 'Smooth & Shine' },
  { icon: '💅', title: 'Gel Polish', desc: 'Long-lasting Gloss' },
  { icon: '🖌️', title: 'Nail Extensions', desc: 'Acrylic & Gel Art' },
  { icon: '✂️', title: 'Haircut', desc: 'Precision Styling' },
  { icon: '👑', title: 'Bridal Styling', desc: 'Your Perfect Day' },
];

export default function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % services.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => setActiveIndex((current) => (current + 1) % services.length);
  const handlePrev = () => setActiveIndex((current) => (current - 1 + services.length) % services.length);

  return (
    <section className={styles.services}>
      <h3 className={styles.sectionTitle}>Our <em>Signature</em> Services</h3>
      <div className={styles.carouselContainer}>
        <div className={styles.carousel}>
          {services.map((service, index) => {
            const offset = index - activeIndex;
            const absOffset = Math.abs(offset);
            const slideDir = Math.sign(offset);
            
            const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
            const xStep1 = isMobile ? 120 : 180;
            const xStep2 = isMobile ? 200 : 320;
            
            let transform = '';
            let zIndex = 0;
            let filter = '';
            let opacity = 0;
            let boxShadow = 'none';
            let pointerEvents: any = 'none';

            if (absOffset === 0) {
              transform = `translateX(0) translateZ(80px) scale(1) rotateY(0deg)`;
              zIndex = 10;
              filter = `brightness(1)`;
              opacity = 1;
              boxShadow = `0 15px 40px rgba(201, 168, 76, 0.4), 0 0 25px rgba(201, 168, 76, 0.2) inset`;
              pointerEvents = 'auto';
            } else if (absOffset === 1) {
              transform = `translateX(${slideDir * xStep1}px) translateZ(-50px) scale(0.85) rotateY(${-slideDir * 25}deg)`;
              zIndex = 5;
              filter = `brightness(0.5)`;
              opacity = 0.9;
              boxShadow = `0 10px 30px rgba(0,0,0,0.8)`;
              pointerEvents = 'auto';
            } else if (absOffset === 2) {
              transform = `translateX(${slideDir * xStep2}px) translateZ(-150px) scale(0.7) rotateY(${-slideDir * 40}deg)`;
              zIndex = 4;
              filter = `brightness(0.3)`;
              opacity = 0.6;
              boxShadow = `0 5px 20px rgba(0,0,0,0.9)`;
            } else {
              transform = `translateX(${slideDir * (xStep2 + 100)}px) translateZ(-250px) scale(0.5) rotateY(${-slideDir * 60}deg)`;
              zIndex = 1;
              filter = `brightness(0.1)`;
              opacity = 0;
            }

            return (
              <div 
                key={index} 
                className={styles.card} 
                style={{ transform, zIndex, filter, opacity, boxShadow, pointerEvents }}
                onClick={() => setActiveIndex(index)}
              >
                <div className={styles.cardInner}>
                  <span className={styles.cardIcon}>{service.icon}</span>
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className={styles.controls}>
        <button onClick={handlePrev} className={styles.navBtn}>&larr;</button>
        <div className={styles.indicators}>
          {services.map((_, idx) => (
            <div 
              key={idx} 
              className={`${styles.indicator} ${idx === activeIndex ? styles.active : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
        <button onClick={handleNext} className={styles.navBtn}>&rarr;</button>
      </div>
    </section>
  );
}
