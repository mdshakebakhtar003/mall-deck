'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const officialSponsorData = [
  {
    title: "2 Official Sponsor Integration Modules",
    content: "The \"Official Sponsor\" tier focuses on strategic placements, experiential footprint rights, and targeted digital campaigns. These partnerships are operational in nature, where brands provide specific services or products that are integrated into the daily experience of the mall’s millions of visitors."
  },
  {
    title: "2.1 The Coca-Cola Company: Integrated Beverage Partnership",
    content: "The 10-year multimillion-dollar deal with The Coca-Cola Company is a flagship example of an \"Official Sponsor\" integration. The partnership weaves the Coca-Cola portfolio into all facets of the property, including dining, fashion, and entertainment. A key physical manifestation of this is the \"Coca-Cola Social Bubble,\" an entertainment destination where guests can interact with the brand in a highly socialized environment."
  },
  {
    title: "2.2 Marriott Bonvoy: Hospitality and Tourism Integration",
    content: "Marriott Bonvoy serves as the official hotel partner, enhancing the guest experience through exclusive benefits and rewards for its loyalty members. This partnership is critical for the \"mega-tourism\" strategy, as it facilitates overnight stays for visitors from outside the immediate 50-mile radius. Plans include the future development of 3,500 hotel rooms on-site, which will be seamlessly integrated into the Marriott booking system."
  },
  {
    title: "2.3 Hackensack Meridian Health: Wellness and Safety Sponsorship",
    content: "Hackensack Meridian Health serves as a Best-in-Class partner focused on guest safety and high-quality care. During the COVID-19 pandemic, this partnership was vital for implementing safety protocols and hosting community testing sites. The \"Official Sponsor\" status allows the hospital network to maintain high visibility within the mall while providing a tangible service to the guest population."
  },
  {
    title: "2.4 Digital Media Infrastructure (SNA Displays)",
    content: "The \"Official Sponsor\" experience is powered by over 31,000 square feet of networked LED and LCD screens provided by SNA Displays. This network includes 41 dynamic LED displays and over 80 wayfinding and advertising kiosks. The infrastructure allows for \"spectacular\" branding moments, such as the curved \"Slime Tower\" at the theme park entrance, which serves as a backdrop for high-impact creative campaigns.",
    table: {
      headers: ["Digital Asset Type", "Quantity/Scale", "Primary Function"],
      rows: [
        ["LED Displays", "41 Units", "Large-format branding and storytelling"],
        ["LCD Kiosks", "80+ Units", "Interactive wayfinding and point-of-sale ads"],
        ["Exterior MEGA-SPECTACULAR", "11M Pixels", "High-visibility traffic targeting (NJ Turnpike)"],
        ["Interior Bulkheads", "120 LCD Faces", "Subliminal touchpoints during the guest journey"]
      ]
    }
  },
  {
    title: "2.5 BOLDSITE Media: Sales and Campaign Optimization",
    content: "BOLDSITE Media manages the sales and deployment of advertising opportunities across the \"Universe Network\". As a strategic partner, BOLDSITE works with agencies to custom-design immersive brand stories that take over the mall’s digital landscape. This allows official sponsors to create \"synchronized networks\" where multiple assets are within sight at any given time, creating a fully branded environment throughout the property."
  },
  {
    title: "2.6 Branded Cities: Global Brand Connectivity",
    content: "Through an exclusive agreement with Triple Five Group, Branded Cities manages the mall’s exterior digital and static spectaculars. This includes \"The Dream,\" a massive 18,000-square-foot digital spectacular that is the length of nearly two football fields. This asset is strategically positioned to capture the attention of tens of millions of visitors and will play a central role during the 2026 FIFA World Cup."
  },
  {
    title: "2.7 Retail Flagship Sponsorships (Adidas and Toys\"R\"Us)",
    content: "Major retail tenants often function as unofficial sponsors through their massive flagship footprints. In early 2026, Adidas opened its first U.S. soccer-focused store at American Dream to capitalize on the proximity to MetLife Stadium. Similarly, the mall houses the only standalone Toys\"R\"Us global flagship in the United States, which serves as a major draw for families and enhances the \"Family and Fun\" brand pillar of the complex."
  },
  {
    title: "2.8 Entertainment Residencies: The Harlem Globetrotters and JONASCON",
    content: "American Dream hosts major entertainment events that offer unique sponsorship opportunities. The \"JONASCON\" fan convention in 2025 led to a 146.5% surge in foot traffic, demonstrating the mall's capability to act as a venue for massive, targeted fan experiences. The complex also hosts a residency for the Harlem Globetrotters, providing a permanent high-energy entertainment option that complements the theme park offerings."
  },
  {
    title: "2.9 The Culinary Ecosystem: Marcus Samuelsson and MrBeast",
    content: "The culinary landscape at American Dream features \"Official Sponsor\" level celebrity collaborations. World-renowned chef Marcus Samuelsson operates \"Marcus Live!\", while the complex also hosted the first-ever physical MrBeast Burger restaurant. These dining destinations are integrated into the experiential footprint, ensuring that food is treated as a form of entertainment rather than just a utility."
  },
  {
    title: "2.10 Public Transit and Transportation Partnerships",
    content: "The integration of NJ Transit and the Meadowlands station is an essential operational partnership that facilitates the arrival of a significant portion of the mall’s visitors. Official sponsorship opportunities exist within the transit journey, including parking deck entry LCDs and wayfinding signage that connects the rail line directly to the mall’s Court A entrance."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function OfficialSponsorScreen({ onClose }) {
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
        {officialSponsorData.map((item, index) => {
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
              {/* Background Glow specific to index - shifted hue start for variety */}
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 40 + 180}deg)` }} />
              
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
        {officialSponsorData.map((_, index) => (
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
          disabled={currentPage === officialSponsorData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
