'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const popUpData = [
  {
    title: "3 Pop-Up & Activation: The Atria as Agoras of 'Flash' Retail",
    content: "The third leasing path, 'Pop-Up & Activation,' utilizes short-term leases in high-traffic atrium spaces for brand launches and seasonal events. This path offers flexibility for brands and variety for consumers, addressing the static nature of traditional mall leasing."
  },
  {
    title: "3.1 The Mechanics of Pop-Up Retail",
    content: "Pop-up retail, also known as flash retailing, involves opening short-term sales spaces that last from a few days to several weeks. In a megamall like American Dream, which features six distinctive grand atria, these spaces are designed to engage customers in a unique, interactive environment.\n\nCompanies use these activations for several strategic reasons:\n- Market Testing: Brands like H&M and Uniqlo use pop-ups to test specific markets before committing to permanent, long-term leases.\n- Building Interest: They seed products with cultural influencers and build 'buzz' for new brand launches.\n- Seasonal Foot Traffic: Malls use pop-ups to fill vacant spaces with seasonal items like Halloween costumes or holiday gifts, capturing demand without multi-year commitments.\n- Low-Cost Entry: Pop-ups serve as an entry point for smaller businesses or digital-native brands (like Casper or Harry's) looking to establish a physical presence."
  },
  {
    title: "3.2 Atria as Multi-Functional Spaces",
    content: "American Dream’s atria are not merely corridors; they are designed as destinations. One atrium includes an extensive garden with bird-filled aviaries and rabbit fields, while another serves as an entertainment hub. The 'Albero dei Sogni' (Secret Garden), a tree-like sculpture with 75,000 LED lights, plays music and serves as a backdrop for brand activations.\n\nThese spaces facilitate 'ambient marketing,' where brand imagery is integrated into the environment itself, turning the public space into a 'micro-universe' for promotion. For example, a brand might launch a new product using the 60-foot fashion fountain or a temporary kiosk in a high-traffic area, utilizing brand ambassadors to distribute samples and interact with shoppers."
  },
  {
    title: "3.3 Guerrilla Marketing and Social Currency",
    content: "Activations often utilize 'guerrilla marketing'—unconventional strategies that use surprise to create a dramatic impression. This might include 'product animations' where a space is personalized with a brand’s imagery to create an immersive experience. A famous example of this retail-style mechanism is the Coca-Cola 'Happiness Machine,' which dispensed unexpected gifts like pizza and flowers to create an emotional connection with consumers.\n\nThis strategy is particularly effective for 'brand launches.' A brand can lease a space in an atrium for a week, create a highly visual and interactive exhibit, and generate enough social media content to reach millions of people beyond the mall's physical walls. This exchange of 'social currency' for consumer engagement is a hallmark of the 'experiential commerce' model."
  },
  {
    title: "3.4 Pop-Ups as a Response to Vacancy and the Retail Apocalypse",
    content: "In the UK and US, landlords have increasingly used pop-ups to fill vacancies left by departing department store chains like Sears or J.C. Penney. By offering 'short-term leases,' mall operators can maintain the appearance of a vibrant, full center while searching for permanent tenants.\n\nThis flexibility is essential in a market where the 'Amazon Effect' has led to a 50% decline in mall visits in some regions. Pop-ups ensure that every visit to the mall offers something new, countering the predictability of traditional retail.",
    table: {
      headers: ["Concept", "Duration", "Goal", "Example/Mechanism"],
      rows: [
        ["Flash Retailing", "Days to Weeks", "High-impact buzz", "Brand launches in grand atria."],
        ["Seasonal Pop-up", "1–3 Months", "Capture seasonal spend", "Halloween or Christmas-themed shops."],
        ["Brand Experience", "Varies", "Interactive engagement", "Samsung 837 style VR/art exhibits."],
        ["Pop-up Venue", "Event-based", "Community gathering", "Music festival or art show conversions."]
      ]
    }
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function PopUpActivationScreen({ onClose }) {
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
        {popUpData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 45 + 240}deg)` }} />
              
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
        {popUpData.map((_, index) => (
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
          disabled={currentPage === popUpData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
