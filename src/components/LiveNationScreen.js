'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';
import ShredImage from './ShredImage';

const liveNationData = [
  {
    title: "2.1 The Dream Live Performing Arts Center: A 3,000-Seat Centerpiece",
    content: "At the heart of the mall's entertainment strategy is the Dream Live Performing Arts Center. Located on the second and third levels above the Garden Court, this 30,000-square-foot facility is designed as a multi-purpose environment. With a seating capacity of 3,000, it fills a critical gap in the regional market.\n\nThe venue’s architectural fluidity allows for \"infinite seating configurations,\" making it equally suitable for a red-carpet gala, an experiential brand exhibit, or a mid-sized concert.",
    bgImage: "/event_cap_1_intro.png",
    table: {
      headers: ["Venue Metric", "Specification and Industry Context"],
      rows: [
        ["Total Area", "30,000 sq. ft. of customizable, transformable floor space."],
        ["Seating Capacity", "3,000 seats; larger than NJPAC’s Prudential Hall (2,900)."],
        ["Standing Capacity", "900 guests for standing-room-only or gala-style configurations."],
        ["Levels", "Multi-level design offering diverse vantage points and immersive views."],
        ["Bars", "Four signature bars positioned across multiple levels to manage flow."]
      ]
    }
  },
  {
    title: "2.2 Flexible VIP Lounges and Intimate Spaces",
    content: "Beyond its large-scale arenas, American Dream offers a series of intimate VIP lounges designed for high-end corporate hospitality and private functions. These spaces are often integrated into the larger attractions, such as the 19 luxury cabanas and 28 skyboxes within the DreamWorks Water Park. These areas provide private, climate-controlled environments with views of the Manhattan skyline, making them ideal for high-net-worth individual (HNWI) hosting and exclusive corporate retreats.",
    bgImage: "/event_cap_2_pac.png"
  },
  {
    title: "2.3 The Expo Center: Massive Festival Footprints",
    content: "For events requiring a footprint larger than traditional theaters, the Expo Center provides a vast, open-plan environment. This venue is utilized for large-scale trade shows, community festivals, and multi-day sports tournaments. Its design prioritizes \"wide open\" aesthetics and tall ceilings, allowing for the construction of elaborate temporary stages or large-scale interactive installations.",
    bgImage: "/event_cap_3_dream_square.png"
  },
  {
    title: "2.4 Nickelodeon Universe: The Entertainment Stage",
    content: "The world’s largest indoor theme park is more than an amusement destination; it is a massive event venue with a dedicated entertainment stage. The park’s infrastructure supports group exclusives and live entertainment for thousands of guests simultaneously. During major activations, the entire theme park can be \"purchased\" for private use, providing a high-capacity, high-energy environment for company parties or large-scale youth summits.",
    bgImage: "/event_cap_4_rink.png"
  },
  {
    title: "2.5 DreamWorks Water Park: The Six-Acre Event Hub",
    content: "As North America’s largest indoor water park, this six-acre facility offers a unique \"tropical\" backdrop for events year-round. Beyond its 35 slides, the venue is engineered to host concerts on its wave pool deck and large-scale birthday celebrations in specialized themed suites. The ability to maintain a consistent warm climate in a region known for harsh winters makes it a premium option for event planners seeking a unique atmosphere.",
    bgImage: "/event_cap_5_water_park.png"
  },
  {
    title: "2.6 The Rink @ The Arena: Professional Athletics and Galas",
    content: "The Rink is an NHL-regulation-size ice arena that serves as a multi-functional event space. While it primarily hosts public skating and hockey tournaments, its size and professional-grade lighting make it suitable for large-scale corporate galas and broadcast-ready athletic competitions, such as the 2024 USA Curling Championships. The venue can be quickly converted from ice to a hard floor to accommodate massive banquets or trade shows.",
    bgImage: "/event_cap_6_theme_park.png"
  },
  {
    title: "2.7 Big SNOW: The Sub-Zero Corporate Retreat",
    content: "As the first indoor real-snow ski slope in North America, Big SNOW offers a one-of-a-kind environment for corporate team-building and private celebrations. The venue provides a \"cool and unforgettable\" backdrop where guests can connect through winter sports regardless of the external weather. The infrastructure includes a full equipment rental system and a lodge area suitable for post-event hosting.",
    bgImage: "/event_cap_7_big_snow.png"
  },
  {
    title: "2.8 Specialized Private Party Room Ecosystem",
    content: "American Dream has developed a standardized but highly thematic private party room ecosystem, particularly within Nickelodeon Universe and The Rink. These rooms are designed for rapid turnaround and high-volume hosting, with a focus on ease of logistics for the host.\n\nThese packages include entry tickets, a dedicated party host, and logistical support for food and beverage pick-up from on-site restaurants, illustrating the mall’s \"plug-and-play\" model for mid-sized events.",
    table: {
      headers: ["Room Theme", "Capacity", "Pricing (Mon-Thu)", "Pricing (Fri-Sun)"],
      rows: [
        ["SpongeBob Private Room", "25 guests", "$1,699", "$1,999"],
        ["Nickelodeon Themed Room", "25 guests", "$1,699", "$1,999"],
        ["Nickelodeon Green Room", "12 guests", "$1,599", "$1,899"],
        ["Semi-Private Shared Floor", "10+ guests", "$1,299", "$1,399"]
      ]
    },
    bgImage: "/event_cap_8_luxury_suites.png"
  },
  {
    title: "2.9 The Gameroom Powered by Hasbro: Team-Building Excellence",
    content: "The Gameroom is a 2022 addition to the mall’s portfolio, offering a variety of interactive games and board-game-themed challenges. It is specifically marketed for team-building, appreciation events, and social gatherings. The space combines high-tech gaming with casual dining, providing a relaxed environment for corporate groups to foster \"friendly competition\".",
    bgImage: "/event_cap_9_tech_specs.png"
  },
  {
    title: "2.10 Activate Games: The High-Tech Physical Challenge",
    content: "Activate Games represents the \"next evolution\" in the mall's attractions, blending digital technology with physical activity across a 5,000-square-foot East Coast flagship location. Teams of 2–5 players use RFID wristbands to track progress through over 500 different games, including \"Mega Grid,\" \"Hoops,\" and \"Climb\". The technical infrastructure of this venue makes it an ideal spot for data-driven corporate competitions and intense team-building sessions.",
    bgImage: "/event_cap_10_catering.png"
  },
  {
    title: "2.11 The Garden: Seasonal and Social Events",
    content: "The Garden is a landscaped indoor area designed for social events, outdoor-style receptions, and seasonal activations. During the winter, it is transformed into a \"Winter Wonderland\" with falling snowflakes and holiday decor, providing a serene environment for private mixers or brand launch events.",
    bgImage: "/event_cap_11_security.png"
  },
  {
    title: "2.12 Technical Infrastructure: A/V and Branding",
    content: "Event capabilities are significantly enhanced by the mall’s built-in technical infrastructure. All major venues feature state-of-the-art lighting and sound, with built-in stages and expert production teams provided through the Live Nation partnership. Branding is a core capability; the complex offers nine-display video walls and 75-inch LCDs for customized brand graphics, ensuring that corporate sponsors can achieve high-impact visibility throughout the event lifecycle.",
    bgImage: "/event_cap_12_transit.png"
  },
  {
    title: "2.13 Food and Beverage: Signature Dining Integration",
    content: "American Dream’s event model is supported by a variety of on-site restaurants that offer customizable menus, including kosher and vegetarian options. Signature spots like Carpaccio and Marcus Live! serve as sophisticated venues for sit-down dinners and VIP receptions. The integration of \"R&B Wine Fridays\" and \"Merry Mondays\" highlights the ability of these dining venues to host recurring social events that drive consistent mid-week foot traffic.",
    bgImage: "/event_cap_13_hotels.png"
  },
  {
    title: "2.14 Logistical Scale: Parking and Accessibility",
    content: "A critical capability for any 5,000+ capacity venue is its ingress and egress logistics. American Dream utilizes a massive 33,000-space parking lot and garage system, which is augmented by its role as a regional public transportation hub. This infrastructure allows the complex to host stadium-sized crowds during match days at MetLife without overwhelming the local road network.",
    bgImage: "/event_cap_14_media.png"
  },
  {
    title: "2.15 Safety, Security, and Event Management Policies",
    content: "The facility operates with a sophisticated event management framework. Organizers are encouraged to book 3 to 9 months in advance, with clear cancellation policies (e.g., no refunds for cancellations less than 30 days prior). All events are supported by a professional management team, and tax-exempt organizations are accommodated with standard ST-5 certification requirements. This professionalized approach ensures that American Dream meets the standards of high-level corporate and international clients.",
    bgImage: "/event_cap_15_sustainability.png"
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function LiveNationScreen({ onClose }) {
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
            // Optional: remove class when out of view to re-animate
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
        {liveNationData.map((item, index) => {
          const number = item.title.split(' ')[0];
          const actualTitle = item.title.substring(number.length).trim();
          
          return (
            <div 
              key={index} 
              className={styles.page}
              ref={(el) => (pageRefs.current[index] = el)}
              style={{ position: 'relative' }}
            >
              <ShredImage 
                src={item.bgImage ? item.bgImage : unsplashImages[index % unsplashImages.length]} 
                inView={currentPage === index} 
              />
              {/* Dark Overlay so text is readable */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)', zIndex: -1 }} />
              
              {/* Background Glow fallback */}
              {!item.bgImage && <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 25}deg)` }} />}
              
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
        {liveNationData.map((_, index) => (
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
          disabled={currentPage === liveNationData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
