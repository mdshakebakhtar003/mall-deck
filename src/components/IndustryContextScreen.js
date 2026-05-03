'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LiveNationScreen.module.css';

const contextData = [
  {
    title: "4 Comparative Megamall Infrastructures: Global and Domestic Context",
    content: "American Dream does not exist in a vacuum; it is part of a global trend toward 'megamalls' that serve as all-in-one entertainment cities."
  },
  {
    title: "4.1 The Triple Five Dynasty: Mall of America and West Edmonton Mall",
    content: "The Triple Five Group, owned by the Ghermezian family, owns the three largest malls in North America. Their philosophy centers on the integration of massive indoor theme parks. Mall of America, which opened in 1992, features a 7-acre Nickelodeon Universe at its center, a model that was expanded upon at American Dream.\n\nThe Mall of America’s Nickelodeon Universe features 27+ attractions, including five roller coasters like SpongeBob SquarePants Rock Bottom Plunge. These attractions are more than just additions; they are the primary reason many of the 32 million annual visitors travel to the mall. At American Dream, this model was refined with the addition of Big SNOW, the first indoor ski slope in North America, and the world's largest indoor water park, DreamWorks Water Park.",
    table: {
      headers: ["Feature", "Mall of America (MN)", "American Dream (NJ)", "West Edmonton Mall (AB)"],
      rows: [
        ["Total Area", "5,600,000 sq ft", "3,000,000 sq ft", "5,300,000 sq ft"],
        ["Opening Year", "1992", "2019", "1981 (Phase 1)"],
        ["Primary Theme Park", "Nickelodeon Universe", "Nickelodeon Universe", "Galaxyland (formerly Fantasyland)"],
        ["Water Park", "No (Sea Life Aquarium)", "DreamWorks Water Park", "World Waterpark"],
        ["Annual Visitors", "~32 Million", "Targeted ~40 Million (pre-pandemic)", "~30 Million"]
      ]
    }
  },
  {
    title: "4.2 The Next Generation: American Dream Miami",
    content: "The future of this model is being planned in Miami-Dade County. If completed, American Dream Miami would be the largest shopping mall in North America at 6.2 million square feet. The plan includes even more extreme experiential features, such as an indoor artificial lake offering submarine rides, a Legoland Discovery Center, and a 3.5 million-square-foot retail space.\n\nHowever, the Miami project highlights the environmental challenges of such developments. Concerns have been raised about its proximity to the Everglades National Park and its impact on South Florida traffic. Despite these controversies, the Triple Five Group remains committed to the project, seeing it as the logical progression of the 'megamall' into a full-scale tourist resort with 500+ stores and 8 anchors."
  },
  {
    title: "4.3 Global Megamall Rankings: The Asian and Middle Eastern Giants",
    content: "While American Dream is massive by US standards, it is small compared to the 'mega-malls' of Asia and the Middle East. The global leader, Iran Mall in Tehran, features over 21 million square feet of space—seven times the size of American Dream.\n\nThese global giants often include features like university buildings, hotels, and Bay-area resorts within the mall footprint, as seen with SM Mall of Asia in the Philippines. The American Dream model is an attempt to bring this level of 'comprehensive environment' to the North American market, where the traditional mall has been in severe decline.",
    table: {
      headers: ["Global Rank", "Mall Name", "Country", "City", "GLA (sq ft)", "Notable Feature"],
      rows: [
        ["1", "Iran Mall", "Iran", "Tehran", "21,000,000", "Largest in the world."],
        ["2", "The Avenues Mall", "Kuwait", "Al Rai", "13,000,000", "Largest in Kuwait."],
        ["5", "South China Mall", "China", "Dongguan", "7,100,000", "High vacancy rates historically."],
        ["12", "Mall of America", "USA", "Bloomington", "5,600,000", "Largest in the US and Americas."],
        ["N/A", "American Dream", "USA", "E. Rutherford", "3,000,000", "2nd largest in the US."]
      ]
    }
  },
  {
    title: "5 The Crisis of the American Mall: Why the Megamall Model Persists",
    content: "To understand why a developer would build a 3-million-square-foot mall in the 2020s, one must analyze the 'Retail Apocalypse' and the collapse of the suburban mall.\n\nMany malls in the United States are currently in 'severe decline' or have closed entirely, becoming 'dead malls'. This is due to a massive over-supply of retail space; by 2022, the U.S. had 24.5 square feet of retail space per capita, compared to 4.5 square feet in Europe."
  },
  {
    title: "5.1 The Decline of the Subprime Mall",
    content: "From 2006 to 2010, the percentage of malls considered 'dying' (vacancy rates over 40%) or 'unhealthy' (20-40%) increased greatly. The failure of these centers is often tied to the decline of their department store anchors. Sears, for example, dropped from 3,500 stores in 2006 to just 5 in 2026. When these anchors close, they leave 'label scars' over the entrance, signaling the death of the mall to the surrounding community."
  },
  {
    title: "5.2 The Bifurcation of Retail: Winners and Losers",
    content: "While middle-market malls are dying, two types of retail centers are thriving:\n- Value-Driven Centers: Discount superstores (Walmart, Target), warehouse clubs (Costco), and dollar stores continue to remain productive.\n- Experiential Megamalls: High-end destinations like American Dream, King of Prussia, and Aventura Mall. These centers have 'de-malled' by adding entertainment, experiential features, and 'big-box' stores as anchors.\n\nAmerican Dream’s strategy is built on the premise that people will always want to gather in physical spaces if those spaces offer something they cannot get elsewhere. You can buy a shirt on Amazon, but you cannot ski on real snow in July or visit a Munchies-themed food hall online. This 'experience economy' is the only viable path forward for large-scale physical retail."
  },
  {
    title: "5.3 Financial Fragility and Management",
    content: "Despite their popularity, megamalls are financially fragile. American Dream’s construction started in 2004 and was stalled for years by the bankruptcy of Lehman Brothers in 2009. Triple Five Group had to secure massive financing to complete the project, and the COVID-19 pandemic significantly disrupted their revenue stream shortly after opening.\n\nThe management of these centers (handled by Ameream, LLC for American Dream) requires constant innovation. They must curate a 'retail mix' that includes fashion, gifts, and entertainment, while also managing 33,000 parking spaces and public transit connections to ensure a steady flow of visitors."
  },
  {
    title: "6 Synthesis and Strategic Recommendations for the Retail Sector",
    content: "The analysis of American Dream’s three leasing paths—Luxury Flagships, Experiential F&B, and Pop-Up Activations—provides a roadmap for the future of physical retail."
  },
  {
    title: "6.1 Findings on Luxury Anchoring",
    content: "The research indicates that luxury wings must be distinct, high-concept environments that mirror the prestige of the brands they house. The 'Avenue' model, with its fashion fountain and museum-scale interiors, is successful because it offers an alternative to the 'standard mall' experience. For mall operators, the goal should be to secure 'heritage brands' that act as exclusive flagships, driving traffic from both local affluent residents and international tourists."
  },
  {
    title: "6.2 Findings on Gastronomic Destinations",
    content: "Food is no longer an amenity; it is a primary anchor. The transition from food courts to curated food halls like Munchies and H-Mart is essential for attracting younger, 'experience-focused' demographics. Operators should focus on 'interactive' and 'shareable' dining experiences (like hot pot or themed food halls) that cannot be replicated by delivery services or online shopping."
  },
  {
    title: "6.3 Findings on Flexibility and Innovation",
    content: "The use of atria for 'Pop-Up & Activation' is a critical tool for maintaining mall relevance. Short-term leases allow for a constantly changing retail environment, providing a sense of 'newness' and 'discovery' for repeat visitors. Brands should use these spaces not just for sales, but for 'brand experience' and 'social currency' creation, leveraging guerrilla marketing to generate digital 'buzz'."
  },
  {
    title: "6.4 Conclusion: The Megamall as a Micro-City",
    content: "Ultimately, the successful modern mall is less a shopping center and more a micro-city. By integrating public transit, diverse dining, high-prestige retail, and world-class entertainment, American Dream has created a template for survival in the post-retail apocalypse era. While the financial risks are significant, the 'experiential megamall' represents the final frontier of physical retail—a space where the act of gathering is as valuable as the act of purchasing. The ongoing development of American Dream Miami suggests that this model will only grow in scale and complexity as it seeks to capture the imagination of the 21st-century consumer."
  }
];

const unsplashImages = ["https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1518605368461-1e1e1fb33c5e?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000&auto=format&fit=crop","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"];

export default function IndustryContextScreen({ onClose }) {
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
        {contextData.map((item, index) => {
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
              <div className={styles.bgGlow} style={{ filter: `hue-rotate(${index * 25 + 10}deg)` }} />
              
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
        {contextData.map((_, index) => (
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
          disabled={currentPage === contextData.length - 1}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
