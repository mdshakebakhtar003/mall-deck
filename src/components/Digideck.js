'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TopNavigation from './TopNavigation';
import SubmoduleOverlay from './SubmoduleOverlay';
import styles from './Digideck.module.css';

export default function Digideck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeSubmodule, setActiveSubmodule] = useState(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // Handle scroll wheel
  useEffect(() => {
    const handleWheel = (e) => {
      if (activeSubmodule) return;
      if (e.deltaY > 10 || e.deltaX > 10) {
        setCurrentSlide(prev => Math.min(prev + 1, 14));
      } else if (e.deltaY < -10 || e.deltaX < -10) {
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      }
    };

    let timeout;
    const debouncedWheel = (e) => {
      if (timeout) return;
      handleWheel(e);
      timeout = setTimeout(() => { timeout = null; }, 600); // Prevent ultra-fast scrolling through all slides
    };

    window.addEventListener('wheel', debouncedWheel);
    return () => window.removeEventListener('wheel', debouncedWheel);
  }, [activeSubmodule]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || activeSubmodule) return;
    const deltaX = touchStartX.current - e.changedTouches[0].clientX;
    const deltaY = Math.abs(touchStartY.current - e.changedTouches[0].clientY);
    // Only trigger if horizontal swipe is dominant
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > deltaY) {
      if (deltaX > 0) {
        setCurrentSlide(prev => Math.min(prev + 1, 14));
      } else {
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      }
    }
    touchStartX.current = null;
  };

  return (
    <div 
      className={styles.deckContainer} 
      style={{ overflow: 'hidden' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <SubmoduleOverlay 
        activeSubmodule={activeSubmodule} 
        onClose={() => setActiveSubmodule(null)} 
      />

      <TopNavigation 
        activeSubmodule={activeSubmodule} 
        onOpenSubmodule={setActiveSubmodule} 
      />

      {/* Navigation Arrows */}
      {currentSlide > 0 && !activeSubmodule && (
        <button 
          onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
          style={{ position: 'absolute', top: '50%', left: '2rem', transform: 'translateY(-50%)', zIndex: 100, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', padding: '1rem', color: 'white', cursor: 'pointer', transition: 'all 0.3s ease' }}
          onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.8)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
        >
          <ChevronLeft size={32} />
        </button>
      )}

      {currentSlide < 14 && !activeSubmodule && (
        <button 
          onClick={() => setCurrentSlide(prev => Math.min(prev + 1, 14))}
          style={{ position: 'absolute', top: '50%', right: '2rem', transform: 'translateY(-50%)', zIndex: 100, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', padding: '1rem', color: 'white', cursor: 'pointer', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.8)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
        >
          <ChevronRight size={32} />
        </button>
      )}
      
      <div 
        className={styles.progressBarContainer}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const percentage = clickX / rect.width;
          const targetSlide = Math.round(percentage * 14);
          setCurrentSlide(targetSlide);
        }}
        style={{ zIndex: 100 }}
      >
        <div 
          className={styles.progressBarFill} 
          style={{ width: `${(currentSlide / 14) * 100}%`, height: '100%', backgroundColor: 'var(--accent)', transition: 'width 0.3s ease' }}
        />
      </div>

      <div 
        className={`${styles.slidesWrapper} ${activeSubmodule ? styles.pushback : ''}`}
        style={{ 
          transform: `translateX(-${currentSlide * 100}vw)`, 
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'absolute',
          top: 0, left: 0, width: '1500vw', height: '100vh',
          display: 'flex', flexDirection: 'row'
        }}
      >
        {/* Slide 1: The Cinematic Overview of Ambition and Scale */}
        <section className={`${styles.slide} ${styles.heroSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <video 
            className={styles.bgVideo} 
            autoPlay muted loop playsInline
            src="/yes.mp4" 
            style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', zIndex: -2 }}
          />
          <div className={styles.overlay} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: -1 }} />
          <div className={styles.content}>
            <h2 className="luxury-text">The Cinematic Overview<br/>of Ambition and Scale</h2>
            <p>55% Entertainment. 45% Retail. 3 Million Square Feet of Unprecedented Scale.</p>
          </div>
        </section>

        {/* Slide 2: Strategic Location and Unrivaled Access */}
        <section className={`${styles.slide} ${styles.dataSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.dataGrid}>
            <div className={styles.dataContent}>
              <h2 className="luxury-text">Strategic Location & Access</h2>
              <p>5 miles from Manhattan. Gateway to 65M annual tourists.</p>
              <div className={styles.statBox}>
                <div className={styles.stat}><h3>1</h3><span>American Dream Way</span></div>
                <div className={styles.stat}><h3>33,000</h3><span>Parking Spaces</span></div>
                <div className={styles.stat}><h3>5</h3><span>Bus Lines & NJ Transit</span></div>
              </div>
              <div className={styles.advantageBox}>
                <h3>Next to MetLife Stadium</h3>
                <p>Home to the 2026 World Cup Final.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 3: Market Intelligence and Demographic Reach */}
        <section className={`${styles.slide} ${styles.splitSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.splitLeft}>
            <h2 className="luxury-text">Market Intelligence</h2>
            <p>A unique mix of high-frequency local shoppers and high-spend international travelers.</p>
            <ul className={styles.featureList}>
              <li><strong>20 Million:</strong> Local Resident Pool</li>
              <li><strong>40 Million:</strong> Annual Projected Visitors</li>
              <li><strong>65 Million:</strong> Regional Tourists</li>
              <li><strong>220 Minutes:</strong> Average Dwell Time (Event)</li>
            </ul>
          </div>
          <div className={styles.splitRight}>
             <div className={styles.highlightBox}>
               <h3>JonasCon Case Study</h3>
               <p>25% of visitors came from 50+ miles away, highlighting the ability to target affluent demographics through dynamic happening programming.</p>
             </div>
          </div>
        </section>

        {/* Slide 4: Retail Redefined */}
        <section className={`${styles.slide} ${styles.luxurySlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0, backgroundImage: "url('/bg_retail_eco_1777609631409.png')" }}>
          <div className={styles.content}>
            <h2 className="luxury-text">Retail Redefined</h2>
            <p>The Global Flagship Ecosystem featuring the world's only standalone Toys "R" Us and IT'SUGAR.</p>
          </div>
        </section>

        {/* Slide 5: The Avenue */}
        <section className={`${styles.slide} ${styles.splitSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.splitLeft}>
            <h2 className="luxury-text">The Avenue</h2>
            <p>300,000 sq ft of Curated Luxury anchored by Saks Fifth Avenue.</p>
            <ul className={styles.featureList}>
              <li><strong>Saks Fifth Avenue:</strong> 110,000 sq ft Anchor</li>
              <li><strong>Saint Laurent:</strong> Custom Storefront (1,460 sq ft)</li>
              <li><strong>Hermès:</strong> High-visibility Boutique</li>
              <li><strong>Jonathan Adler:</strong> Sculpture Garden</li>
            </ul>
          </div>
          <div className={styles.splitRight}>
             <div className={styles.highlightBox}>
               <h3>A Visual Paradise</h3>
               <p>Giant chandelier, vaulted ceilings, and valet service for a seamless elite experience.</p>
             </div>
          </div>
        </section>

        {/* Slide 6: Gastronomy and Lifestyle */}
        <section className={`${styles.slide} ${styles.diningSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.content}>
            <h2 className="luxury-text">Gastronomy & Lifestyle</h2>
            <p>Over 100 Dining Options. From Munchies Food Hall to Eyal Shani’s Miznon.</p>
          </div>
        </section>

        {/* Slide 7: Nickelodeon Universe */}
        <section className={`${styles.slide} ${styles.entertainmentSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.overlay} style={{ background: 'rgba(0,0,0,0.6)' }}/>
          <div className={styles.content}>
            <h2 className="luxury-text">Nickelodeon Universe</h2>
            <p>The Anchor of Imagination. Largest indoor theme park in the Western Hemisphere.</p>
            <div className={styles.cardsContainer}>
              <div className={styles.card}>
                <h3>The Shredder</h3>
                <p>World's tallest/longest free-spinning roller coaster</p>
              </div>
              <div className={styles.card}>
                <h3>Steepest Drop</h3>
                <p>Record-holding coaster with a 121.5-degree drop</p>
              </div>
              <div className={styles.card}>
                <h3>Events Venue</h3>
                <p>Unmatched stage for group exclusives and private parties</p>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 8: DreamWorks Water Park */}
        <section className={`${styles.slide} ${styles.entertainmentSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0, backgroundImage: "url('https://images.unsplash.com/photo-1570535352655-15a0c102a0a2?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className={styles.overlay} style={{ background: 'rgba(0,0,0,0.6)' }}/>
          <div className={styles.content}>
            <h2 className="luxury-text">DreamWorks Water Park</h2>
            <p>North America’s largest indoor water park (6 acres) at a balmy 81 degrees.</p>
            <div className={styles.cardsContainer}>
              <div className={styles.card}>
                <h3>1.5-Acre Wave Pool</h3>
                <p>1.5M gallons of water, used for professional surf sessions.</p>
              </div>
              <div className={styles.card}>
                <h3>Speed Slide</h3>
                <p>World’s Tallest Indoor Speed Slide.</p>
              </div>
              <div className={styles.card}>
                <h3>VIP Treatment</h3>
                <p>28 Skybox Suites and 19 Luxury Cabanas.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 9: Big SNOW and The Rink */}
        <section className={`${styles.slide} ${styles.splitSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0, backgroundImage: "url('https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2026&auto=format&fit=crop')" }}>
          <div className={styles.splitLeft}>
            <h2 className="luxury-text">Winter Sports Module</h2>
            <p>Big SNOW & The Rink. Cool and unforgettable backdrops for corporate functions.</p>
            <ul className={styles.featureList}>
              <li><strong>Big SNOW:</strong> 180,000 sq ft indoor real-snow ski resort</li>
              <li><strong>The Rink:</strong> NHL regulation-sized ice rink</li>
              <li><strong>Events:</strong> Hosted the FIFA World Cup Trophy Tour</li>
            </ul>
          </div>
          <div className={styles.splitRight}>
             <div className={styles.highlightBox}>
               <h3>Always-On Entertainment</h3>
               <p>Consistent foot traffic during both peak and off-peak seasons.</p>
             </div>
          </div>
        </section>

        {/* Slide 10: The Property as a Global Event Platform */}
        <section className={`${styles.slide} ${styles.eventsSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.overlay} style={{ background: 'rgba(0,0,0,0.7)' }}/>
          <div className={styles.content}>
            <h2 className="luxury-text">A Global Event Platform</h2>
            <p>From JonasCon to the 39-Day Dream Fan Fest. Driving massive crowds for high-profile moments.</p>
          </div>
        </section>

        {/* Slide 11: Dream Live */}
        <section className={`${styles.slide} ${styles.splitSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.splitLeft}>
            <h2 className="luxury-text">Dream Live</h2>
            <p>Technical Specs & Performance Capabilities. 30,000 sq ft of transformable space.</p>
            <ul className={styles.featureList}>
              <li><strong>Capacity:</strong> 3,000 Seats / 900 Standing Room</li>
              <li><strong>Audio:</strong> L-Acoustics Sound System</li>
              <li><strong>Digital Marquee:</strong> Huge public-facing instant brand recognition</li>
              <li><strong>Hospitality:</strong> VIP Boxes & 4 Bars</li>
            </ul>
          </div>
          <div className={styles.splitRight}>
             <div className={styles.highlightBox}>
               <h3>Best-in-Class Venue</h3>
               <p>Ideal for rock, hip-hop, pop, comedy, and high-end corporate galas.</p>
             </div>
          </div>
        </section>

        {/* Slide 12: Strategic Partnerships and Corporate Tiers */}
        <section className={`${styles.slide} ${styles.dataSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.dataGrid}>
            <div className={styles.dataContent}>
              <h2 className="luxury-text">Strategic Partnerships</h2>
              <p>Joining forces with global leaders like Coca-Cola, Marriott, and Hackensack Meridian.</p>
              <div className={styles.statBox}>
                <div className={styles.stat}><h3>Official</h3><span>Naming Rights & Max Brand Association</span></div>
                <div className={styles.stat}><h3>Platinum</h3><span>VIP Event Access & Digital Exposure</span></div>
                <div className={styles.stat}><h3>Gold</h3><span>Targeted Brand Awareness</span></div>
              </div>
              <div className={styles.advantageBox}>
                <h3>Multi-Year Agreements</h3>
                <p>Customized activations to surprise and wow target audiences.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 13: Digital Out-of-Home and Media Infrastructure */}
        <section className={`${styles.slide} ${styles.luxurySlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0, backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className={styles.content}>
            <h2 className="luxury-text">Boundless Brand Environments</h2>
            <p>Over 200 interior and exterior displays managed by SNA Displays and BOLDSITE Media.</p>
          </div>
        </section>

        {/* Slide 14: The Leasing Path */}
        <section className={`${styles.slide} ${styles.splitSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.splitLeft}>
            <h2 className="luxury-text">The Leasing Path</h2>
            <p>Optimizing scalability. From 3+ year permanent leases to specialty kiosks.</p>
            <ul className={styles.featureList}>
              <li><strong>Retail Flagship:</strong> Long-term brand presence (Zara, H&M)</li>
              <li><strong>Specialty/Pop-up:</strong> Testing new products with low friction</li>
              <li><strong>Restaurant:</strong> Access to affluent, adventurous client base</li>
              <li><strong>Experiential:</strong> Integration with major attractions</li>
            </ul>
          </div>
          <div className={styles.splitRight}>
             <div className={styles.highlightBox}>
               <h3>Proven Recipe for Success</h3>
               <p>Consistent 18% quarterly visit growth through an unrivaled combination of retail and entertainment.</p>
             </div>
          </div>
        </section>

        {/* Slide 15: Strategic Vision */}
        <section className={`${styles.slide} ${styles.ctaSlide}`} style={{ position: 'relative', height: '100vh', flexShrink: 0 }}>
          <div className={styles.overlay} style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.2))' }}/>
          <div className={styles.content}>
            <h2 className="luxury-text" style={{ fontSize: '5rem' }}>The World Comes to Play</h2>
            <p style={{ fontSize: '2rem', marginBottom: '3rem' }}>They'll all know you're here when you put yourself here.</p>
            <div className={styles.btnGroup}>
              <button className={styles.ctaButton}>Leasing Team</button>
              <button className={styles.ctaButton}>Plan Your Event</button>
              <button className={styles.ctaButton}>Partner With Us</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
