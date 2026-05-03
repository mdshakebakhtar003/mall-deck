'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const audienceDataData = [
  {
    title: "3 Audience Data and Performance Metrics",
    content: "The \"Audience Data\" button is the data-driven heart of the partnership deck, providing proof of performance for brands. American Dream reaches an estimated 40 million annual visitors, with a demographic profile that is 65% ABC1, characterized by a heavy international presence."
  },
  {
    title: "3.1 Regional Population and Catchment Area Analytics",
    content: "The mall sits at the center of the most densely populated region in North America. Approximately 21 million people live within a 50-mile radius, with an average household income exceeding $96,000. This provides an massive, high-disposable-income \"trade area\" that is unmatched by most other retail environments in the United States."
  },
  {
    title: "3.2 Annual Foot Traffic Projections and Trends",
    content: "American Dream is projected to attract 40 million visitors annually once fully stabilized. In 2024, the property reportedly saw the largest year-on-year increase in footfall of all retail destinations in the USA. This growth is driven by the staggered opening of attractions and the continuous addition of high-profile retail flagships."
  },
  {
    title: "3.3 Dwell Time and Guest Engagement Data",
    content: "Data from Placer.ai indicates that \"experiential\" malls like American Dream achieve significantly higher dwell times than traditional shopping centers. During major events like JonasCon, the average visit lasted 220 minutes—nearly four hours—compared to the year-to-date average of 141 minutes. This extended dwell time increases the \"multiple touchpoint\" opportunities for brands integrated into the concourse.",
    table: {
      headers: ["Metric", "Regular Visit Base", "Event-Driven Visit Base"],
      rows: [
        ["Average Dwell Time", "141 Minutes", "220 Minutes"],
        ["Out-of-Town Visits (50+ mi)", "17.9%", "25.0%"],
        ["Return Visitor Rate", "N/A", "92% (High Frequency)"]
      ]
    }
  },
  {
    title: "3.4 Demographic Segmentation: The ABC1 Advantage",
    content: "The mall’s trade area on major event days has shown a surge in \"affluent singles\" and \"non-family households,\" representing the coveted ABC1 demographic. These visitors typically have fewer household expenses and more discretionary income for luxury shopping and high-end dining. The mall’s focus on \"The Avenue\" and gourmet food halls is specifically designed to cater to this high-spending segment."
  },
  {
    title: "3.5 International Visitor Inflow and Tourism Impact",
    content: "Given its proximity to Manhattan and Newark Liberty International Airport, American Dream attracts a heavy international presence. International visitors often stay longer and spend more than local shoppers, viewing the mall as a primary destination in their travel itinerary. This international demographic is a key selling point for global luxury brands seeking to maintain a worldwide presence."
  },
  {
    title: "3.6 Proof of Performance: Quividi Audience Intelligence",
    content: "To prove the effectiveness of digital campaigns, the \"Universe Network\" is equipped with Quividi’s audience and campaign intelligence platform. This system provides real-time data on audience impressions, demographics, and proofs of performance for every advertising campaign. Brands can measure exactly how many people viewed their content and the specific duration of engagement."
  },
  {
    title: "3.7 Sales Velocity and Leasing Health",
    content: "As of 2023, American Dream was 89% leased, having successfully opened more than 170,000 square feet of new tenant space in a single landmark year. Sales volumes for flagship brands like Saks Fifth Avenue, Hermès, and Saint Laurent have been reported as strong, validating the \"The Avenue\" luxury strategy."
  },
  {
    title: "3.8 Traffic Impact of the 2026 FIFA World Cup",
    content: "The upcoming 2026 FIFA World Cup is expected to provide a historic spike in audience data. With MetLife Stadium hosting the championship game, the \"exterior digital spectaculars\" at American Dream are poised to reach millions of international visitors during a concentrated four-week period. This event is projected to be the single largest traffic-driver in the project's history."
  },
  {
    title: "3.9 Return Visitor Loyalty and Community Hub Status",
    content: "A critical metric for sustainability is the return visitor rate. Data suggests that American Dream has successfully established itself as a \"community hub,\" with a 92% return visitor rate among those who have visited at least four times. This high level of loyalty suggests that the \"experiential\" model fosters a lasting connection with the guest base, moving beyond transactional retail to shared community experience."
  },
  {
    title: "3.10 Digital and Social Media Impressions",
    content: "The complex’s social media presence, notably on Instagram (@americandream), and its digital content creation—such as the viral moments surrounding the opening of the physical MrBeast Burger—generate millions of organic impressions. These impressions extend the \"Audience Data\" reach far beyond the physical walls of the mall, providing partners with a global digital footprint."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function AudienceDataScreen({ onClose }) {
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
        {audienceDataData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 320}deg)` }} />
              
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
        {audienceDataData.map((_, index) => (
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
          disabled={currentPage === audienceDataData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
