'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const retailCoreData = [
  {
    title: "1 The Commercial and Retail Core – The Shops & Restaurants",
    content: "The retail podium, known officially as The Shops & Restaurants at Hudson Yards, serves as the economic and social heartbeat of the district. Designed by Kohn Pedersen Fox (KPF) and Elkus Manfredi Architects, the structure encompasses approximately one million square feet of space across seven vertical levels. This facility is not merely a traditional shopping mall but a 'super-regional' center that integrates high-street fashion, luxury heritage brands, and gourmet dining into a vertical urban format."
  },
  {
    title: "1.1 Architectural Integration and Vertical Urbanism",
    content: "The architecture of the retail podium is defined by its role as a connecting tissue between the primary office towers, 10 and 30 Hudson Yards. KPF founding partner Bill Pedersen conceived the structure as part of an architectural triptych, ensuring that the movement of tens of thousands of daily employees and residents flows seamlessly through the commercial space. Unlike the sprawling, horizontal format of suburban malls like the Mall of America, the Hudson Yards retail center utilizes a vertical strategy to maximize land utility over the rail yards.\n\nThe interior is characterized by a massive central atrium that provides views of the 'Vessel,' a monumental public sculpture, and the surrounding skyline. This visual transparency is a deliberate design choice intended to mitigate the 'dead mall' effect where shoppers feel isolated from the outside world; instead, the mall feels like a continuation of the city’s public square."
  },
  {
    title: "1.2 The Tenant Ecosystem and Strategic Branding",
    content: "The retail strategy at Hudson Yards follows a 'Fifth Avenue mix' model, placing luxury anchors like Dior and Chanel on the same footprint as high-street brands like H&M and Zara. This approach ensures that the center remains accessible to the 125,000 people expected to visit, live, and work in the neighborhood daily. The tenant mix is organized vertically to guide foot traffic from street-level luxury to upper-level lifestyle and dining.",
    table: {
      headers: ["Floor Level", "Tenant Category", "Key Brands"],
      rows: [
        ["Level 1", "Luxury & Heritage", "Cartier, Coach, Dior, Fendi, Louis Vuitton"],
        ["Level 2", "Contemporary & Specialty", "AG Jeans, Muji, Rhone, Uniqlo"],
        ["Level 3", "High-Street Fashion", "Aritzia, H&M, Sephora, Zara"],
        ["Level 4", "Lifestyle & Convenience", "Dylan’s Candy Bar, Shake Shack, H&M (Large Format)"],
        ["Level 5", "Fine Dining & Specialty", "Bouchon Bakery, Peak, Wild Ink"],
        ["Level 6", "Fine Dining & Anchors", "Estiatorio Milos, TAK Room (Former)"],
        ["Level 7", "Premium Services", "Zodiac Room, Peak with Priceless"]
      ]
    }
  },
  {
    title: "1.3 Adaptive Reuse and the Corporate Office Transition",
    content: "The economic landscape of Hudson Yards underwent a significant transformation following the global pandemic. The original anchor, Neiman Marcus, which occupied 250,000 square feet across the top three levels, closed its location in 2020. This prompted a strategic pivot toward adaptive reuse. In 2023, the Related Companies sold 445,000 square feet of the mall's original footprint to Wells Fargo for $550 million.\n\nThis conversion of retail space into corporate office space reflects a broader trend in real estate where 'dead mall' space is revitalized by integrating professional workforces. The presence of nearly 2,300 Wells Fargo employees directly within the mall structure provides a built-in consumer base for the remaining 100+ retailers and 20+ restaurants, stabilizing the commercial ecosystem against the volatility of tourism-based retail."
  },
  {
    title: "1.4 Culinary Arts and the 'Dining Destination' Strategy",
    content: "Gourmet food and beverage (F&B) operations are central to the identity of Hudson Yards. Restaurateur Thomas Keller selected 11 fine dining establishments located on the upper floors to serve as a vertical culinary destination. This is supplemented by José Andrés’ Mercado Little Spain, a 35,000-square-foot food hall on the ground level of 10 Hudson Yards that offers authentic Spanish tapas, paella, and sangria.\n\nThe integration of Michelin-starred dining alongside casual options like Shake Shack and Magnolia Bakery creates a 'lifestyle center' environment. This strategy follows the evolution of modern shopping centers which, according to the International Council of Shopping Centers (ICSC), must offer experiential features to survive the 'retail apocalypse' affecting North American malls."
  },
  {
    title: "1.5 Infrastructure, Accessibility, and the Smart City Framework",
    content: "The retail core’s viability is anchored by the $2.4 billion extension of the New York City Subway 7 train to the 34th Street-Hudson Yards station. This connectivity allows the mall to function as a regional hub, pulling visitors from Queens and the greater New York area. Furthermore, the district is built as a 'LEED Gold Neighborhood,' utilizing state-of-the-art technology for data speed, communication, and environmental monitoring.\n\nOn-site power generators and hospitality-inspired building services ensure business continuity for retailers and office tenants alike. The district also provides curated concierge services, including the 'Jim's Cobbler Concierge' for leather repair and general curbside pickup options, reflecting a commitment to high-end service levels."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function RetailCoreScreen({ onClose }) {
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
        {retailCoreData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 10}deg)` }} />
              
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
        {retailCoreData.map((_, index) => (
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
          disabled={currentPage === retailCoreData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
