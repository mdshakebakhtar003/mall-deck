'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const highlightsData = [
  {
    title: "3 Past Highlights and Major Broadcast Events",
    content: "The historical performance of American Dream serves as evidence of its ability to host complex, high-visibility events. From international sports tournaments to major musical performances and high-stakes fashion shows, the complex has demonstrated a consistent ability to manage diverse content."
  },
  {
    title: "3.1 The 2024 USA Curling Championships",
    content: "In a significant show of technical capability, The Rink @ The Arena hosted the 2024 USA Curling Championships. This event required precise ice management and high-definition broadcast infrastructure, proving the mall’s ability to host professional-grade athletic competitions that are consumed by a global television audience.",
    bgImage: "/event_past_1_curling.png"
  },
  {
    title: "3.2 The Live Nation Inaugural Concert Series (2022)",
    content: "The 2022 concert series marked the beginning of the mall’s life as a major music venue. Performances by Ludacris, Lil Tjay, and Sheck Wes demonstrated the mall's ability to handle high-energy crowds and contemporary touring logistics. The series also included Japanese rock act Band-Maid, highlighting the complex's appeal to diverse, niche fanbases.",
    bgImage: "/event_past_2_inaugural.png"
  },
  {
    title: "3.3 FIFA World Cup 2026: Dream Fan Fest Planning",
    content: "American Dream is set to be the \"soccer sanctuary\" for the 2026 FIFA World Cup, hosting a 39-day celebration known as Dream Fan Fest. The mall will serve as a regional \"Fan Hub,\" featuring massive viewing parties, live concerts, and celebrity appearances. This highlight reflects the complex’s long-term strategic positioning as a global tourism destination."
  },
  {
    title: "3.4 The Messi Experience: A Multi-Room AI Journey",
    content: "The opening of \"The Messi Experience\" highlights the mall’s commitment to cutting-edge experiential technology. This multi-room journey uses AI-powered challenges to allow guests to learn about Lionel Messi’s career and test their own soccer skills. This activation serves as a key draw for international soccer fans ahead of the World Cup."
  },
  {
    title: "3.5 Grace Chen Couture Runway Show",
    content: "In September 2021, the \"The Collections\" luxury wing hosted the Grace Chen Couture Runway Show. This event positioned American Dream as a competitor in the high-fashion space, utilizing the mall’s high-end retail environment as a backdrop for international \"Real Women\" couture."
  },
  {
    title: "3.6 Holiday Dreamland: Seasonal Broadcast Excellence",
    content: "Each winter, the \"Holiday Dreamland\" activation provides a broadcast-ready festive environment. The event features Santa’s arrival parade, larger-than-life nutcrackers, and the \"Black Friday Dream Grab\". These events are designed to be highly \"shareable\" on social media, driving millions of digital impressions for the mall and its partners."
  },
  {
    title: "3.7 The Latin Social: Anniversary Edition",
    content: "The mall’s anniversary celebrations, particularly \"The Latin Social,\" draw massive local crowds for dance competitions and cultural celebrations. These events highlight the mall’s ability to serve as a community hub for the diverse population of the New York-New Jersey metro area."
  },
  {
    title: "3.8 Prom & Bridal Fest: Niche Retail Activation",
    content: "The \"Prom & Bridal Fest,\" presented by Diana Mahrach and hosted by G.I.V.E., illustrates the mall's success in connecting retail tenants with target consumer groups. These events combine fashion shows with vendor booths, creating a \"one-stop-shop\" experience for consumers and driving direct sales for mall tenants."
  },
  {
    title: "3.9 E-sports and Gaming: The Dragon Ball World Tour",
    content: "American Dream’s role in the gaming and E-sports community was solidified by hosting the Dragon Ball World Tour. This event brought together fans of the iconic franchise for competitions and retail activations, demonstrating the complex’s ability to host high-intensity, technology-driven fan events."
  },
  {
    title: "3.10 Inkey List \"Passport to Glow\" Event",
    content: "The beauty and wellness sector is represented by activations like the Inkey List \"Passport to Glow\" event at Ulta Beauty. These brand-specific activations utilize the mall’s high foot traffic to launch new products and engage with consumers through interactive stations."
  },
  {
    title: "3.11 New Jersey Hall of Fame Opening (2024)",
    content: "The 2024 opening of the permanent New Jersey Hall of Fame was a major cultural highlight. The event featured a state-of-the-art interactive museum that celebrates New Jersey's legends, providing the mall with an intellectual and educational anchor that attracts school groups and history enthusiasts."
  },
  {
    title: "3.12 2024 American Dream Dance Off",
    content: "The \"American Dream Dance Off\" is a recurring high-energy event that brings together street dancers and freestyle performers. This challenge moves from the theme park stages to the central courts, illustrating the mall’s ability to utilize its entire physical footprint for live entertainment."
  },
  {
    title: "3.13 Pride at American Dream",
    content: "The mall hosts major inclusivity events, such as \"Pride at American Dream,\" featuring late-night celebrations and specialized programming. These events demonstrate the mall's commitment to social responsibility and its role as a welcoming space for all segments of the population."
  },
  {
    title: "3.14 AAPI Seminar: \"Stories That Shape Us\"",
    content: "Reflecting its commitment to cultural dialogue, American Dream hosts the annual AAPI forum to celebrate Asian Pacific American Heritage Month. This event features storytelling and seminars, proving that the mall’s venues are as effective for high-level discussion as they are for roller coasters."
  },
  {
    title: "3.15 Victory Fighting League: \"Havoc on the Hudson\"",
    content: "The \"Havoc on the Hudson\" martial arts event, presented by the Victory Fighting League, showcases the complex’s ability to host premier professional and amateur mixed martial arts (MMA) events. This type of programming requires high-security protocols and a ring-based seating configuration, further proving the versatility of the mall's event staff."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function PastHighlightsScreen({ onClose }) {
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
        {highlightsData.map((item, index) => {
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
              
              {/* Background Glow fallback */}
              {!item.bgImage && <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 20 + 240}deg)` }} />}
              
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
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.pageIndicator}>
        {highlightsData.map((_, index) => (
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
          disabled={currentPage === highlightsData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
