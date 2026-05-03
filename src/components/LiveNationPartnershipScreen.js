'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const partnershipData = [
  {
    title: "1 The Live Nation Global Partnership and Talent Routing",
    content: "The formalization of a multi-year partnership with Live Nation in April 2022 signaled American Dream’s intent to dominate the mid-tier concert and live event market in the Northeastern United States. This alliance provides the complex with exclusive access to top-tier global talent and a sophisticated routing system that integrates the mall’s venues into the broader touring cycles of international artists.",
    bgImage: "/event_ln_1_partnership.png"
  },
  {
    title: "2 The Mechanics of the Exclusive Partnership",
    content: "The partnership is predicated on a collaborative model where Live Nation acts as the exclusive content provider for the complex’s primary performance spaces, most notably the Dream Live Performing Arts Center and various stages within the theme parks. By leveraging Live Nation’s global booking power, American Dream can secure artists who might otherwise skip the New Jersey market or opt for standard theaters in Manhattan. The strategic advantage for Live Nation lies in the mall's unique demographic profile; the facility attracts a multi-generational audience, providing a high-visibility platform for artist activations, pop-up shops, and launch parties.\n\nGeoff Gordon, Regional President for Live Nation Northeast, has articulated the partnership's potential to \"enhance the customer experience and drive new audiences\" by showcasing a diverse lineup that spans music, comedy, and cultural programming. This approach effectively transforms the mall from a passive retail environment into an active cultural hub that operates 24/7 in the digital and physical consciousness of the consumer.",
    bgImage: "/event_ln_2_routing.png"
  },
  {
    title: "3 Artist Benefits and the \"On The Road Again\" Program",
    content: "Central to the Live Nation ecosystem is the \"On The Road Again\" program, which directly impacts the types of talent appearing at American Dream. This initiative, developed in conjunction with Willie Nelson, is designed to support developing artists by alleviating the financial burdens of touring. Artists playing in Live Nation-affiliated clubs and theaters—a category that includes the Dream Live venue—benefit from the elimination of venue merchandise cuts, allowing them to keep 100% of their merch profits.\n\nFurthermore, the partnership provides artists with sophisticated marketing support, including access to a network of 75-inch LCD displays and a massive public-facing marquee at American Dream. These assets allow artists to build their brand presence within the mall environment long before they take the stage. For rising stars, the \"Next On\" program offers additional opportunities, such as rent-free venue access and professional photography, which are critical for building a sustainable fan base in a competitive market.",
    bgImage: "/event_ln_3_festival.png"
  },
  {
    title: "4 Strategic Synergy with MetLife Stadium",
    content: "The proximity of American Dream to MetLife Stadium—the home of the New York Giants and Jets—creates a unique logistical and marketing synergy. Live Nation utilizes American Dream as a \"Fan Hub\" during stadium-level tours. On days when major acts perform at MetLife, American Dream hosts pre-concert events, afterparties, and exclusive retail pop-ups. This \"halo effect\" ensures that the complex captures secondary spending from stadium attendees while providing artists with a secondary, more intimate venue for VIP experiences or fan meet-and-greets.",
    bgImage: "/event_ln_4_ticketing.png"
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function LiveNationPartnershipScreen({ onClose }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const pageRefs = useRef([]);

  useEffect(() => {
    // Animate in
    gsap.fromTo(containerRef.current, 
      { autoAlpha: 0, scale: 0.95 }, 
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.inView);
          } else {
            entry.target.classList.remove(styles.inView);
          }
        });
      },
      { threshold: 0.5 }
    );

    pageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleClose = () => {
    gsap.to(containerRef.current, {
      autoAlpha: 0,
      scale: 0.95,
      duration: 0.4,
      ease: "power2.in",
      onComplete: onClose
    });
  };

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft;
    const width = e.target.clientWidth;
    const page = Math.round(scrollLeft / width);
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  };

  const scrollToPage = (index) => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: width * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <button className={styles.closeBtn} onClick={handleClose}>
        <span>&times;</span>
      </button>

      <div 
        className={styles.scrollContainer} 
        ref={scrollRef}
        onScroll={handleScroll}
      >
        {partnershipData.map((item, index) => {
          const number = item.title.split(' ')[0];
          const actualTitle = item.title.substring(number.length).trim();
          
          return (
            <div 
              key={index} 
              className={styles.page}
              ref={(el) => (pageRefs.current[index] = el)}
              style={{ 
                backgroundImage: item.bgImage ? `url(${item.bgImage})` : `url(${unsplashImages[index % unsplashImages.length]})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
            >
              {/* Dark Overlay so text is readable */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%)', zIndex: -1 }} />
              
              {/* Background Glow fallback */}
              {!item.bgImage && <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 120}deg)` }} />}
              
              <div className={styles.landscapeContainer}>
                <div className={styles.leftColumn}>
                  <div className={styles.watermark}>{number}</div>
                  <h2 className={styles.pageTitle}>{actualTitle}</h2>
                  <div className={styles.divider}></div>
                </div>

                <div className={styles.rightColumn}>
                  <div className={styles.contentBox}>
                    <div className={styles.pageContent}>
                      {item.content.split('\n\n').map((paragraph, i) => (
                        <p key={i} className={styles.paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.pageIndicator}>
        {partnershipData.map((_, index) => (
          <div 
            key={index} 
            className={`${styles.dot} ${index === currentPage ? styles.active : ''}`}
            onClick={() => scrollToPage(index)}
          />
        ))}
      </div>

      <div className={styles.navigationArrows}>
        <button 
          className={styles.navArrow} 
          onClick={() => scrollToPage(currentPage - 1)}
          disabled={currentPage === 0}
        >
          &#8592;
        </button>
        <button 
          className={styles.navArrow} 
          onClick={() => scrollToPage(currentPage + 1)}
          disabled={currentPage === partnershipData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
