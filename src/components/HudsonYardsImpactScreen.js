'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const hudsonYardsImpactData = [
  {
    title: "4 The Economic and Geopolitical Impact of the Hudson Yards Model",
    content: "The construction of Hudson Yards is expected to contribute nearly $19 billion annually to New York City’s Gross Domestic Product (GDP). This is a direct result of the project’s ability to attract 'Class A' office tenants who are fleeing older, less efficient buildings for the state-of-the-art infrastructure of the West Side. Major companies such as L'Oreal, Coach, SAP, and BCG have established their headquarters within the district, drawn by the 'work-play-live' ecosystem."
  },
  {
    title: "4.1 Resilience Through Diversification",
    content: "The project's multi-layered structure provides a high degree of economic resilience. While the retail sector faced challenges during the global pandemic, the office and cultural sectors continued to drive value. The conversion of the Neiman Marcus space into office space for Wells Fargo is a masterclass in risk mitigation, shifting the mall’s reliance away from discretionary consumer spending and toward high-value corporate occupancy."
  },
  {
    title: "4.2 Comparisons with Global Super-Regional Centers",
    content: "When compared to the Mall of America or the super-regional malls described in the ICSC classification, Hudson Yards stands out for its high-density verticality and cultural depth. While a traditional mall like the Mall of America relies on amusement park attractions to drive foot traffic, Hudson Yards utilizes 'The Shed' and the 'High Line' to provide a more sophisticated, multi-disciplinary draw.",
    table: {
      headers: ["Factor", "Hudson Yards (NYC)", "Mall of America (MN)"],
      rows: [
        ["Geographic Type", "Urban Vertical", "Suburban Horizontal"],
        ["Primary Anchor Type", "Corporate Office & Culture", "Department Store & Amusement Park"],
        ["Transit Model", "Subway-Integrated", "Highway & Light Rail"],
        ["Target Demographic", "Global Elite & Local Professionals", "Regional Family & Tourist"],
        ["Public Space", "14 Acres (High Line/Plaza)", "Internalized Atriums"]
      ]
    }
  },
  {
    title: "4.3 Technological and Sustainability Framework",
    content: "Hudson Yards is not only an architectural marvel but a technological one. It is the first 'quantified community' in Manhattan, where sensors track everything from air quality to traffic patterns to optimize the resident and visitor experience. This data-driven approach is complemented by the project's sustainability goals."
  },
  {
    title: "4.4 LEED Gold and Environmental Performance",
    content: "The achievement of LEED Gold certification for the neighborhood reflects the implementation of several cutting-edge systems:\n\nCogeneration Plant: Hudson Yards generates its own power through a highly efficient microgrid, ensuring that the buildings remain operational even during city-wide blackouts.\n\nStormwater Management: The district collects rainwater from roofs and public plazas, storing it in massive tanks to irrigate the 14 acres of greenery and to cool the power plants.\n\nPneumatic Waste System: To keep the streets clean, the development uses an underground pneumatic system to transport trash and recyclables at high speeds, eliminating the need for garbage trucks on the internal streets."
  },
  {
    title: "4.5 Conclusion",
    content: "Hudson Yards represents a definitive blueprint for the future of urban centers. By successfully layering a massive commercial podium, a kinetic cultural institution, and high-altitude experiential venues over a critical piece of transportation infrastructure, the project has redefined what is possible in modern real estate. The three core components—the retail core, the cultural center, and the event frontiers—work in a symbiotic relationship to ensure the district remains a vibrant, economically robust destination. Whether it is through the adaptive reuse of retail space for corporate giants like Wells Fargo, the kinetic engineering of The Shed, or the record-breaking heights of Edge, Hudson Yards continues to set the global standard for mixed-use development and vertical urbanism. The project's commitment to sustainability, technological innovation, and cultural equity ensures its position as the new epicenter of New York City's business and social landscape."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function HudsonYardsImpactScreen({ onClose }) {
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
        {hudsonYardsImpactData.map((item, index) => {
          const numberMatch = item.title.match(/^([\d.]+)/);
          const number = numberMatch ? numberMatch[1] : '';
          const actualTitle = item.title.replace(/^([\d.]+)\s*/, '').trim();
          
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 300}deg)` }} />
              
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
        {hudsonYardsImpactData.map((_, index) => (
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
          disabled={currentPage === hudsonYardsImpactData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
