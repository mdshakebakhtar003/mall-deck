'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const foundingPartnerData = [
  {
    title: "1 Founding Partner Strategic Modules",
    content: "The \"Founding Partner\" tier represents the highest level of brand integration within the American Dream ecosystem. These partnerships are defined by category exclusivity, naming rights, and a 360-degree integration across the complex’s digital and physical infrastructure. The following modules detail the core components that constitute the value proposition for founding-level stakeholders."
  },
  {
    title: "1.1 The Triple Five Group’s Management and Ownership Structure",
    content: "The management of American Dream is conducted through Ameream, LLC, which functions as a dedicated subsidiary of the Triple Five Group. Triple Five's ownership is foundational to the project’s success, as the firm possesses a unique pedigree in developing the world’s most visited shopping malls. The company’s approach involves transforming traditional retail environments into \"mega-tourism destinations\". The founding strategy is rooted in the belief that integrated entertainment creates a sustainable draw that survives fluctuations in the traditional retail market."
  },
  {
    title: "1.2 Financial Architecture and Capital Investment",
    content: "The founding of American Dream was made possible through a complex $1.67 billion financing arrangement. Key institutional investors including J.P. Morgan, Goldman Sachs, and Prospect Ridge provided the capital necessary to resume construction in 2017. This investment was secured against the projected revenue of the mall’s diversified entertainment and retail segments. The financial stability of the project is a critical component of the \"Founding Partner\" value, as it ensures the long-term viability of the physical assets and branding environments."
  },
  {
    title: "1.3 Architectural Vision and Modular Construction",
    content: "The physical founding of the structure utilized advanced modular construction techniques to manage the scale of the 3-million-square-foot project. The design was led by prominent firms including Gensler, Adamson Architects, and RSM Design. The structural strategy focused on creating an all-enclosed megaproject capable of housing massive roller coasters and water slides. The construction involved the deployment of seven Liebherr tower cranes and a complex finishes schedule that allowed for the staggered opening of different zones."
  },
  {
    title: "1.4 The 70/30 Entertainment-to-Retail Strategic Pivot",
    content: "A defining characteristic of the founding vision under Triple Five was the strategic decision to allocate approximately 70% of the mall’s floor area to entertainment and dining, with only 30% reserved for traditional retail. This pivot, finalized in April 2020, was a direct response to the \"retail apocalypse\" and the rising dominance of e-commerce. By prioritizing experiences that cannot be replicated online—such as indoor skiing or massive wave pools—American Dream established itself as a resilient commercial model."
  },
  {
    title: "1.5 Infrastructure and Global Connectivity",
    content: "The founding of the complex within the Meadowlands Sports Complex provided it with immediate access to critical transportation arteries, including the New Jersey Turnpike, Route 3, and Route 120. Over 110 million vehicles pass the site annually, providing an immense \"Founding Partner\" visibility footprint. Furthermore, the integration with the NJ Transit Meadowlands station and various bus lines (85, 355, 356, 703, 772) ensures that the complex is accessible to both local commuters and international tourists arriving from Manhattan."
  },
  {
    title: "1.6 The Luxury Anchor: \"The Avenue\"",
    content: "Founding the \"Avenue\" wing as a curated luxury destination was essential for attracting high-net-worth demographics. This wing features world-renowned fashion houses such as Hermès, Saint Laurent, and Tiffany & Co.. Unlike traditional department store anchors, The Avenue acts as a high-end experiential anchor, drawing affluent shoppers through unique storefronts (like the largest Balenciaga mall store in North America) and fine-dining establishments like Carpaccio.",
    table: {
      headers: ["Store", "Classification", "Impact"],
      rows: [
        ["Hermès", "Global Flagship", "Dominant luxury presence; attracts HNW individuals"],
        ["Balenciaga", "North American Flagship", "Largest mall store in the region; fashion-forward draw"],
        ["Rolex / Cartier", "Boutique Storefronts", "High-value transaction volume; enhances prestige"],
        ["Saks Fifth Avenue", "Luxury Department Store", "Comprehensive luxury offering; multi-generational appeal"]
      ]
    }
  },
  {
    title: "1.7 The Record-Breaking Entertainment Foundational Pillars",
    content: "The entertainment offerings at American Dream are not merely amenities; they are the foundational drivers of foot traffic. These include Nickelodeon Universe (the largest indoor theme park in the Western Hemisphere), DreamWorks Water Park (North America’s largest indoor water park), and Big SNOW (the first indoor, year-round ski resort in North America). These attractions hold numerous world records for height and speed, ensuring that the \"American Dream\" brand is associated with world-class superlatives."
  },
  {
    title: "1.8 Branding and Visual Identity Development",
    content: "The development of a sophisticated branding system was led by RSM Design, focusing on a narrative that is \"timeless and stands out from the rest\". The visual identity is inspired by a \"lens\" that filters out everyday life to focus on the \"spirit of the American Dream\". This branding permeates every aspect of the guest journey, from the digital kiosks to the environmental graphics, creating a cohesive and immersive experience that is essential for founding partners seeking brand alignment."
  },
  {
    title: "1.9 Strategic Relationship with MetLife Stadium",
    content: "A founding element of the American Dream project is its symbiotic relationship with MetLife Stadium, the home of the New York Giants and New York Jets. The mall is positioned as the primary hospitality and entertainment hub for the stadium’s massive events, including NFL games, concerts, and the upcoming 2026 FIFA World Cup. This strategic placement allows founding partners to tap into the stadium’s 80,000+ seat capacity during peak events."
  },
  {
    title: "1.10 Sustainability and Long-Term Environmental Stewardship",
    content: "As a founding partner in the Meadowlands community, American Dream has prioritized innovative waste management and recycling firms such as Interstate Waste Services. This focus on sustainability is part of a broader corporate social responsibility strategy that aims to mitigate the environmental impact of such a massive enclosed structure while ensuring operational efficiency for decades to come."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function FoundingPartnerScreen({ onClose }) {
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
        {foundingPartnerData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 30 + 60}deg)` }} />
              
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
        {foundingPartnerData.map((_, index) => (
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
          disabled={currentPage === foundingPartnerData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
