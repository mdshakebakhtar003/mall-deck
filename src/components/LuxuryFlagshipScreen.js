'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const luxuryFlagshipData = [
  {
    title: "1 The Luxury Flagship: The Avenue and the Architecture of Prestige",
    content: "The first leasing path identified within the modern megamall framework is the 'Luxury Flagship,' a strategy centered on the creation of high-prestige zones that house global heritage brands. At American Dream, this is manifested in 'The Avenue,' a dedicated luxury wing that opened on September 17, 2021. This section examines the structural and psychological components of luxury anchoring.",
    bgImage: "/lease_lux_1_intro.png"
  },
  {
    title: "1.1 The Genesis of The Avenue: From Xanadu to Luxury Destination",
    content: "The development of a luxury-specific precinct was not part of the site’s original 1994 proposal as Meadowlands Mills. The evolution from a proposed outlet mall to a high-end destination occurred through successive ownership changes, moving from The Mills Corporation to Colony Capital, and finally to the Triple Five Group in 2011. Under Triple Five’s stewardship, the project was redesigned to compete not with local suburban malls, but with the premier shopping districts of Manhattan, such as Fifth Avenue and Madison Avenue.\n\nThe Avenue serves as a 'mall within a mall,' utilizing museum-scale interiors and high-concept architecture to differentiate it from the more populist entertainment zones of the complex. This design philosophy acknowledges that luxury consumers demand an environment that reflects the exclusivity of the brands they frequent. The inclusion of grand atria flooded with natural light and the integration of fine art throughout the corridor are deliberate attempts to elevate the shopping experience into a cultural event.",
    bgImage: "/lease_lux_2_genesis.png"
  },
  {
    title: "1.2 Anchor Tenants and Global Heritage Brands",
    content: "The viability of a luxury wing depends entirely on its 'draw tenants'—large-scale flagship locations that signal prestige and drive foot traffic from affluent demographics. The Avenue is anchored by Saks Fifth Avenue, a 10-story namesake of the iconic New York institution.\n\nThe presence of brands like Hermès and Louis Vuitton is critical; these are 'flagship' locations that often stock larger inventories and offer more personalized services than standard mall outlets. By securing these tenants, American Dream positions itself as a destination for international tourists who would otherwise limit their high-end shopping to New York City.",
    table: {
      headers: ["Tenant", "Category", "Level", "Significance and Strategic Role"],
      rows: [
        ["Saks Fifth Avenue", "Luxury Department Store", "Multiple", "Serves as the primary anchor for the luxury wing, mirroring its Manhattan presence."],
        ["Hermès", "Heritage Fashion", "Level 1", "A 'heritage brand' that anchors the lower level, emphasizing exclusivity."],
        ["Tiffany & Co.", "High-End Jewelry", "Level 1", "Provides a 'superspecialty' focus on jewelry and luxury gifts."],
        ["Louis Vuitton", "Luxury Accessories", "Level 1", "A globally recognized fashion house that drives high-frequency luxury browsing."],
        ["Saint Laurent", "High-End Fashion", "Level 1", "Contributes to the 'retail mix' of contemporary European luxury."],
        ["Dolce & Gabbana", "Luxury Apparel", "Level 1", "Adds to the Mediterranean luxury aesthetic of the wing."]
      ]
    },
    bgImage: "/lease_lux_3_anchors.png"
  },
  {
    title: "1.3 The Theatricality of Luxury: The 60-Foot Fashion Fountain",
    content: "A unique feature of The Avenue is its 60-foot fashion fountain, a structure designed with the flexibility to be converted into a catwalk in seconds. This serves the 'shoppertainment' model, allowing brands to host live fashion shows and product launches within the mall's public space. This type of experiential feature is a response to the 'retail apocalypse,' where physical stores must provide sensory experiences that online shopping cannot replicate.\n\nThe fountain acts as a social media magnet, creating 'Instagram moments' that encourage visitors to document their trip, thereby providing organic marketing for the mall and its tenants. This strategy aligns with the behaviors of Millennial and Gen Z consumers, who prioritize 'experience over materialism' and value the social currency gained from unique physical interactions.",
    bgImage: "/lease_lux_4_fountain.png"
  },
  {
    title: "1.4 Competitive Landscape and Regional Luxury Markets",
    content: "To understand the scale of The Avenue, it must be compared to other regional luxury hubs. In New Jersey, American Dream competes with Westfield Garden State Plaza and The Mall at Short Hills. However, its sheer scale and the integration of a 300,000-square-foot amusement park at its center place it in a different category.\n\nKing of Prussia, the third-largest mall in the US, provides the closest comparison in terms of luxury density, featuring brands like Cartier and Tiffany & Co. alongside traditional department stores. American Dream distinguishes itself by pairing these luxury brands with massive entertainment anchors like DreamWorks Water Park and Nickelodeon Universe, creating a 'multi-generational' appeal where one family member can shop at Hermès while another visits a theme park.",
    table: {
      headers: ["Mall", "Location", "Total Area (sq ft)", "Luxury Presence"],
      rows: [
        ["American Dream", "East Rutherford, NJ", "3,000,000", "The Avenue: Saks, Hermès, Tiffany"],
        ["King of Prussia Mall", "King of Prussia, PA", "2,793,200", "Gucci, Louis Vuitton, Cartier, Hermès"],
        ["Aventura Mall", "Aventura, FL", "2,700,000", "Nordstrom, Bloomingdale's, Eataly"],
        ["South Coast Plaza", "Costa Mesa, CA", "2,738,730", "High density of luxury boutiques"]
      ]
    },
    bgImage: "/lease_lux_5_competitive.png"
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function LuxuryFlagshipScreen({ onClose }) {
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
        {luxuryFlagshipData.map((item, index) => {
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
              {!item.bgImage && <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 50}deg)` }} />}
              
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
        {luxuryFlagshipData.map((_, index) => (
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
          disabled={currentPage === luxuryFlagshipData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
