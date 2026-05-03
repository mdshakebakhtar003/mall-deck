'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const experientialFrontierData = [
  {
    title: "3 The Experiential Frontier – Rooftops, Observatories, and Elite Events",
    content: "Button 3 explores the 'experiential' venues of Hudson Yards, which leverage the project's extreme height and luxury hospitality to create world-class event spaces. These include the Edge observation deck, the Equinox Hotel’s rooftop facilities, and the various private event lofts that overlook the Manhattan skyline."
  },
  {
    title: "3.1 Edge – The Western Hemisphere’s Highest Sky Deck",
    content: "Located at 30 Hudson Yards, Edge is the premier attraction for those seeking a 'vertical' experience of New York. Jutting out from the 100th floor at an elevation of 1,131 feet, it is the highest outdoor observation deck in the Western Hemisphere.\n\nThe engineering of Edge includes a cantilevered deck with a 225-square-foot glass floor, allowing visitors to look directly down at the street level below. The deck is surrounded by 79 angled glass walls, providing 360-degree views of the Hudson River and the entire city skyline. For corporate clients, the 101st floor contains 'Peak,' a bar and event space that can be rented for high-impact galas and investor presentations."
  },
  {
    title: "3.2 The Equinox Hotel – High-Performance Hospitality",
    content: "The first-ever Equinox Hotel is located at 35 Hudson Yards and serves as a flagship for the brand’s 'high-performance living' philosophy. The hotel integrates luxury accommodations with a 60,000-square-foot fitness club, offering guests access to cryotherapy, infrared saunas, and 25-meter saltwater lap pools.\n\nThe hotel’s guest rooms are designed as 'sleep sanctuaries,' featuring medical-grade filtered air and a proprietary sleep system designed to regulate circadian rhythms through AM/PM rituals. For the event planner, the Equinox Hotel offers unique venues that blend wellness and luxury, suitable for executive retreats and bridal parties."
  },
  {
    title: "3.3 The Terrace and Electric Lemon",
    content: "The 'Terrace' concept at Hudson Yards is best exemplified by Electric Lemon, the hotel's signature restaurant and bar. It features an 8,000-square-foot outdoor terrace on the 24th floor, complete with a monumental sculpture by Jaume Plensa and a water feature.\n\nElectric Lemon’s terrace is designed as an 'urban escape,' emphasizing seasonal, locally-sourced cuisine. It has become a premier destination for 'al fresco' dining in Manhattan, offering some of the best sunset views over the Hudson River.",
    table: {
      headers: ["Venue", "Capacity (Guests)", "Notable Features"],
      rows: [
        ["Electric Lemon Terrace", "150-200", "Jaume Plensa sculpture; Sunset views"],
        ["Skyline Terrace (Drift)", "150", "Retractable pergola; Skyline silhouette"],
        ["Patio Bar", "50", "Intimate outdoor bar; Private setting"],
        ["The Glasshouse", "Up to 1,850", "Modular design; Floor-to-ceiling windows"],
        ["Hudson Yards Lofts", "65 per floor", "Photographic studio aesthetic; Rooftop access"]
      ]
    }
  },
  {
    title: "3.4 Private Event Logistics and Capacity Specs",
    content: "Hudson Yards provides a variety of private event spaces beyond the major landmarks.\n\nThe Glasshouse: This contemporary venue offers 18,500 square feet of space across multiple levels, featuring state-of-the-art AV technology and built-in rigging systems for high-impact corporate galas and leadership summits.\n\nLocation05: Situated in the heart of Hudson Yards, this 10,000-square-foot bright white space is ideal for weddings and photo shoots, accommodating up to 250 guests.\n\nThe Terrace at Hyatt Place: For more intimate gatherings, the Hyatt Place New York/Chelsea (walking distance from the Yards) offers a 1,710-square-foot terrace with a retractable roof, holding up to 75 guests."
  },
  {
    title: "3.5 Event Infrastructure and Service Integration",
    content: "The success of Hudson Yards as an event destination is due to its 'turnkey' service model. Venues like Hudson Yards Lofts and Drift provide full-service event planners, high-quality staffing, and on-site kitchens for custom catering. For large-scale events, the district features a four-level truck garage with 27 new loading docks, facilitating efficient load-in and load-out for massive exhibitions and fashion shows.\n\nThe connectivity of the district ensures that attendees can transition from a morning meeting at a 10 Hudson Yards corporate office to a lunch at Mercado Little Spain, followed by an evening reception at Edge, all without leaving the controlled environment of the development."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function ExperientialFrontierScreen({ onClose }) {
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
        {experientialFrontierData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 200}deg)` }} />
              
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
        {experientialFrontierData.map((_, index) => (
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
          disabled={currentPage === experientialFrontierData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
