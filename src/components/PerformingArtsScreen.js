'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const performingArtsData = [
  {
    title: "2 The Performing Arts Center – The Shed and the Cultural Frontier",
    content: "Button 2 addresses the cultural infrastructure of Hudson Yards, primarily concentrated in The Shed, a multi-disciplinary arts center that serves as a civic counterpoint to the surrounding private real estate. Located on city-owned land on West 30th Street, The Shed is housed in the Bloomberg Building and represents a groundbreaking approach to flexible cultural architecture."
  },
  {
    title: "2.1 The Bloomberg Building – Kinetic Architecture",
    content: "Designed by lead architect Diller Scofidio + Renfro and collaborating architect Rockwell Group, the Bloomberg Building is a 170,000-square-foot visual and performing arts center. Its defining characteristic is a retractable outer shell that can deploy or retract within five minutes, utilizing industrial crane technology to transform an outdoor plaza into a temperature-controlled indoor hall.",
    table: {
      headers: ["Component", "Technical Specification"],
      rows: [
        ["Shell Weight", "8 million pounds (3.6 million kg)"],
        ["Material", "Exposed steel frame with ETFE pillows"],
        ["Propulsion", "Six 15-horsepower motors"],
        ["Mobility", "Eight bogie wheels (6-foot diameter)"],
        ["Indoor Area", "170,000 square feet"],
        ["Column-Free Space", "40,000 square feet"]
      ]
    }
  },
  {
    title: "2.2 The McCourt – The Apex of Flexible Event Space",
    content: "When the retractable shell is fully deployed over the adjacent 20,000-square-foot plaza, it creates 'The McCourt,' a massive, column-free venue for large-scale performances and installations. The McCourt can accommodate approximately 1,200 seated guests or up to 2,000 standing for rock concerts. The use of ethylene tetrafluoroethylene (ETFE) for the shell's cladding provides the thermal insulation of glass at a fraction of the weight, allowing the building to be both massive and mobile.\n\nThis space has hosted high-profile events such as Björk's 'Cornucopia' concert series and the premiere of the Michael Bay film 6 Underground. The kinetic nature of the shell allows The Shed to move only a few times a year, responding directly to the specific programming needs of artists."
  },
  {
    title: "2.3 Programming, Theatrical Productions, and 'Open Call'",
    content: "The Shed’s mission is to commission original multi-disciplinary works of art across all creative forms. This includes a rigorous schedule of theatrical productions featuring world-renowned actors and directors. The 'Open Call' program is specifically designed to support early-career New York artists, providing them with the resources and stage to present new work.",
    table: {
      headers: ["Year", "Production Title", "Notable Cast"],
      rows: [
        ["2022", "The Search for Signs of Intelligent Life...", "Cecily Strong"],
        ["2023", "Here We Are (Stephen Sondheim)", "Bobby Cannavale, David Hyde Pierce"],
        ["2024", "King Lear", "Kenneth Branagh"],
        ["2025", "This World of Tomorrow", "Tom Hanks, Kelli O'Hara"],
        ["2026", "The Other Place", "Tobias Menzies, Emma D'Arcy"]
      ]
    }
  },
  {
    title: "2.4 Interior Facilities and the Creative Lab",
    content: "Beyond the kinetic McCourt, the Bloomberg Building contains permanent spaces designed for high-end performance and exhibition. These include:\n\n- The Griffin Theater: A fixed indoor space on the base structure with seating for 500 people, which can be subdivided for smaller performances or film screenings.\n- Exhibition Galleries: Two levels of column-free space totaling 25,000 square feet, designed to museum-quality standards to host visual arts installations.\n- The Lab: Located on the third level, this flexible space serves as a 'creative lab' for rehearsals, experimental performances, and smaller exhibits.\n- Cedric’s at The Shed: A bar and casual eatery located in the Doctoroff Lobby, operated by Danny Meyer’s Union Square Hospitality Group, offering a social space for visitors under the High Line."
  },
  {
    title: "2.5 Governance and Community Integration",
    content: "Although geographically situated within the Hudson Yards development, The Shed is an independent, non-profit organization. This status is critical for its mission to remain an 'accessible' cultural center. It offers IDNYC memberships and provides discounted tickets to artists, students, and seniors. The building itself was ceremonially renamed the Bloomberg Building after former Mayor Michael Bloomberg donated $75 million toward its $475 million construction cost.\n\nThe Shed is uniquely positioned at the northern leg of the High Line, serving as a gateway between the historical Chelsea gallery district and the modern Hudson Yards towers. Its public plaza remains accessible when the shell is retracted, reinforcing the project’s goal to provide 14 acres of public open space to the city."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function PerformingArtsScreen({ onClose }) {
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
        {performingArtsData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 100}deg)` }} />
              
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
        {performingArtsData.map((_, index) => (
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
          disabled={currentPage === performingArtsData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
