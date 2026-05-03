'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const experientialFBData = [
  {
    title: "2 Experiential F&B: The Munchies Food Hall and Gastronomic Destination Theory",
    content: "The second leasing path, 'Experiential F&B,' represents a shift from the functional 'food court' to the 'food hall,' a transition that prioritizes local artisans, diverse cuisines, and media-driven branding. The center of this strategy at American Dream is the Munchies Food Hall."
  },
  {
    title: "2.1 The Munchies Partnership: A Media-Retail Hybrid",
    content: "In 2018, American Dream announced a partnership with VICE Media to create the world’s first Munchies Food Hall. This 38,000-square-foot space, featuring 18 vendors, was curated with the 'youth-driven perspective' of the Munchies digital platform. This represents a significant innovation in mall management: instead of partnering with a celebrity chef, the developer partnered with a content platform.\n\nThis hybrid model allows the mall to tap into an existing audience of millions of digital fans, providing a 'fun, offline experience' where customers can taste the foods they see on screen. The Munchies brand acts as a curator, selecting tenants that align with contemporary food trends rather than standardized national chains."
  },
  {
    title: "2.2 Vendor Diversity and the 'Third Place' Function",
    content: "The Munchies Food Hall and the broader F&B ecosystem at American Dream (which includes over 100 eateries) serve as 'third places'—social environments separate from home and work that facilitate community gathering. This is critical in the post-pandemic retail environment, where consumers visit malls specifically for social experiences like dining.\n\nThe inclusion of an H-Mart Food Hall is particularly noteworthy, as it caters to the diverse demographic of the New York/New Jersey area, offering authentic Asian flavors from Bulgogi Beef Brisket to Dim Sum. This variety ensures that the mall remains a 'food destination in its own right,' rather than just a convenience for shoppers.",
    table: {
      headers: ["Dining Zone", "Size/Scale", "Focus/Concept", "Notable Vendors"],
      rows: [
        ["Munchies Food Hall", "38,000 sq ft", "Media-curated, artisan-led", "Van Leeuwen's, Likkle More Jerk"],
        ["H-Mart Food Hall", "Market Eatery", "Premier Asian Cuisine", "BBQ Chicken, Daily Seoul, Don Don Curry"],
        ["Coca-Cola Eats", "Level 3, Court C", "Fast-casual favorites", "Charleys Philly Steaks, Giacomo's Pizza"],
        ["The Food Hall", "Level 2, Court A", "Signature eats and desserts", "Lady M, Vanessa's Dumpling House"]
      ]
    }
  },
  {
    title: "2.3 The Sit-Down Experience: Fine Dining and Interactive Eating",
    content: "Beyond the food halls, American Dream has integrated 'standalone fine dining' and 'experiential sit-down' concepts. These restaurants are often located in high-traffic areas or within the luxury wing to serve specific customer segments.\n\nFor example, Jarana brings Peruvian cooking into the mall, focusing on shareable plates like ceviche and lomo saltado. Little Sheep Hot Pot offers an interactive experience where diners cook their own meats and vegetables in simmering broth at the table—a social activity that fits perfectly into the 'experiential retail' model. Carpaccio, located in The Avenue, serves the luxury shopper, providing a high-end Italian experience that complements the surrounding heritage brands."
  },
  {
    title: "2.4 Economic Implications of the 'Restaurant Renaissance'",
    content: "The shift toward F&B is a defensive measure against e-commerce. While apparel and electronics can be purchased online, the sensory experience of a 38,000-square-foot food hall or an interactive hot pot meal cannot be digitized. Malls that have successfully integrated high-quality F&B have seen higher resilience during the 'retail apocalypse'.\n\nHowever, the F&B sector is not without risks. Triple Five’s financial challenges, including reported missed payments on the Mall of America mortgage, underscore the high capital costs associated with maintaining these massive, high-concept spaces. The success of the F&B path depends on maintaining high foot traffic from the mall's entertainment anchors, such as Nickelodeon Universe and Big SNOW."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function ExperientialFBScreen({ onClose }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const pageRefs = useRef([]);

  useEffect(() => {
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
        {experientialFBData.map((item, index) => {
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
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)', zIndex: -1 }} />
              {/* Background Glow */}
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 150}deg)` }} />
              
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
                    
                    {item.table && (
                      <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                          <thead>
                            <tr>
                              {item.table.headers.map((header, i) => (
                                <th key={i}>{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {item.table.rows.map((row, i) => (
                              <tr key={i}>
                                {row.map((cell, j) => (
                                  <td key={j}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.pageIndicator}>
        {experientialFBData.map((_, index) => (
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
          disabled={currentPage === experientialFBData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
