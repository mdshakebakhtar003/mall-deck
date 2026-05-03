'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './ShredImage.module.css';

export default function ShredImage({ src, inView }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (inView && containerRef.current) {
      const strips = containerRef.current.querySelectorAll('.' + styles.strip);
      gsap.fromTo(strips, 
        { y: () => Math.random() * 200 - 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [inView]);

  return (
    <div className={styles.container} ref={containerRef}>
      {[...Array(10)].map((_, i) => (
        <div 
          key={i} 
          className={styles.strip}
          style={{
            backgroundImage: `url(${src})`,
            clipPath: `inset(0% ${100 - (i + 1) * 10}% 0% ${i * 10}%)`
          }}
        />
      ))}
    </div>
  );
}
