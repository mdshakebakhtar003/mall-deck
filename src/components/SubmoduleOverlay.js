'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './SubmoduleOverlay.module.css';
import LiveNationScreen from './LiveNationScreen';
import LiveNationPartnershipScreen from './LiveNationPartnershipScreen';
import PastHighlightsScreen from './PastHighlightsScreen';
import FoundingPartnerScreen from './FoundingPartnerScreen';
import OfficialSponsorScreen from './OfficialSponsorScreen';
import AudienceDataScreen from './AudienceDataScreen';
import LuxuryFlagshipScreen from './LuxuryFlagshipScreen';
import ExperientialFBScreen from './ExperientialFBScreen';
import PopUpActivationScreen from './PopUpActivationScreen';
import IndustryContextScreen from './IndustryContextScreen';
import RetailCoreScreen from './RetailCoreScreen';
import PerformingArtsScreen from './PerformingArtsScreen';
import ExperientialFrontierScreen from './ExperientialFrontierScreen';
import HudsonYardsImpactScreen from './HudsonYardsImpactScreen';

export default function SubmoduleOverlay({ activeSubmodule, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const gridRef = useRef(null);
  const [showLiveNation, setShowLiveNation] = useState(false);
  const [showPartnership, setShowPartnership] = useState(false);
  const [showHighlights, setShowHighlights] = useState(false);
  const [showFoundingPartner, setShowFoundingPartner] = useState(false);
  const [showOfficialSponsor, setShowOfficialSponsor] = useState(false);
  const [showAudienceData, setShowAudienceData] = useState(false);
  
  const [showLuxury, setShowLuxury] = useState(false);
  const [showExperiential, setShowExperiential] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const [showContext, setShowContext] = useState(false);
  
  const [showRetailCore, setShowRetailCore] = useState(false);
  const [showPerformingArts, setShowPerformingArts] = useState(false);
  const [showExperientialFrontier, setShowExperientialFrontier] = useState(false);
  const [showImpact, setShowImpact] = useState(false);

  useEffect(() => {
    if (activeSubmodule) {
      // Animate in
      gsap.fromTo(overlayRef.current, 
        { autoAlpha: 0, backdropFilter: 'blur(0px)' }, 
        { autoAlpha: 1, backdropFilter: 'blur(20px)', duration: 0.5, ease: "power2.out" }
      );
      gsap.fromTo(contentRef.current,
        { y: 50, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.2, ease: "power3.out" }
      );

      // Honeycomb Cascade Reveal
      if (contentRef.current) {
        const cards = Array.from(contentRef.current.querySelectorAll('.' + styles.card));
        const listItems = Array.from(contentRef.current.querySelectorAll('.' + styles.listItem));
        const elementsToAnimate = [...cards, ...listItems];
        
        if (elementsToAnimate.length > 0) {
          gsap.fromTo(elementsToAnimate, 
            { 
              scale: 0, 
              opacity: 0, 
              clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' 
            },
            { 
              scale: 1, 
              opacity: 1, 
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%, 0% 100%)',
              duration: 0.8, 
              ease: "back.out(1.5)", 
              stagger: { amount: 0.4, from: "center", grid: "auto" },
              delay: 0.2
            }
          );
        }
      }
    }
  }, [activeSubmodule]);

  const handleClose = () => {
    // Animate out
    gsap.to(contentRef.current, { y: 20, autoAlpha: 0, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, { 
      autoAlpha: 0, 
      backdropFilter: 'blur(0px)', 
      duration: 0.4, 
      delay: 0.1, 
      ease: "power2.in",
      onComplete: onClose
    });
  };

  const getOverlayClass = () => {
    switch(activeSubmodule) {
      case 'events': return styles.bgEvents;
      case 'sponsorship': return styles.bgSponsorship;
      case 'leasing': return styles.bgLeasing;
      case 'venues': return styles.bgVenues;
      default: return '';
    }
  };

  if (!activeSubmodule) return null;

  const renderContent = () => {
    switch(activeSubmodule) {
      case 'events':
        return (
          <div className={styles.subContent}>
            <h2 className="luxury-text">Events & Capabilities</h2>
            <div className={styles.grid}>
              <div className={styles.card} onClick={() => setShowPartnership(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Live Nation Partnership</h3>
                <p>Exclusive access to top-tier global talent and routing.</p>
              </div>
              <div className={styles.card} onClick={() => setShowLiveNation(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>5,000+ Capacity</h3>
                <p>Flexible venues ranging from intimate VIP lounges to massive festival footprints.</p>
              </div>
              <div className={styles.card} onClick={() => setShowHighlights(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Past Highlights</h3>
                <p>Hosted major broadcast events, fashion weeks, and e-sports tournaments.</p>
              </div>
            </div>
            <button className={styles.cta}>Book an Event</button>
          </div>
        );
      case 'sponsorship':
        return (
          <div className={styles.subContent}>
            <h2 className="luxury-text">Partnership Tiers</h2>
            <div className={styles.list}>
              <div className={styles.listItem} onClick={() => setShowFoundingPartner(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Founding Partner</h3>
                <p>Category exclusivity, naming rights, and 360-degree integration across all digital screens.</p>
              </div>
              <div className={styles.listItem} onClick={() => setShowOfficialSponsor(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1470229722913-7c092bce52f3?q=80&w=800&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Official Sponsor</h3>
                <p>Strategic placements, experiential footprint rights, and targeted digital campaigns.</p>
              </div>
              <div className={styles.listItem} onClick={() => setShowAudienceData(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=800&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Audience Data</h3>
                <p>Reach 40M annual visitors. 65% ABC1 demographic with a heavy international presence.</p>
              </div>
            </div>
            <button className={styles.cta}>Discuss Sponsorship</button>
          </div>
        );
      case 'leasing':
        return (
          <div className={styles.subContent}>
            <h2 className="luxury-text">Leasing Paths</h2>
            <div className={styles.grid}>
              <div className={styles.card} onClick={() => setShowLuxury(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Luxury Flagship</h3>
                <p>Anchor spaces in &quot;The Avenue&quot; alongside global heritage brands.</p>
              </div>
              <div className={styles.card} onClick={() => setShowExperiential(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Experiential F&B</h3>
                <p>Join the 38,000 sq ft Munchies Food Hall or open a standalone fine dining concept.</p>
              </div>
              <div className={styles.card} onClick={() => setShowPopUp(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Pop-Up & Activation</h3>
                <p>Short-term leases in high-traffic atrium spaces for brand launches.</p>
              </div>
              <div className={styles.card} onClick={() => setShowContext(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Industry Context</h3>
                <p>Research and analysis of the megamall ecosystem and retail trends.</p>
              </div>
            </div>
            <button className={styles.cta}>Inquire About Leasing</button>
          </div>
        );
      case 'venues':
        return (
          <div className={styles.subContent}>
            <h2 className="luxury-text">Venue Directory</h2>
            <div className={styles.grid}>
              <div className={styles.card} onClick={() => setShowRetailCore(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>The Retail Core</h3>
                <p>One million square feet integrating high-street fashion, luxury heritage brands, and gourmet dining.</p>
              </div>
              <div className={styles.card} onClick={() => setShowPerformingArts(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1540039155732-d68a1f736024?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Performing Arts Center</h3>
                <p>The Shed & The McCourt – Kinetic architecture for large-scale performances and installations.</p>
              </div>
              <div className={styles.card} onClick={() => setShowExperientialFrontier(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Experiential Frontier</h3>
                <p>Edge observation deck, Equinox Hotel rooftops, and elite private event lofts.</p>
              </div>
              <div className={styles.card} onClick={() => setShowImpact(true)} style={{cursor: 'pointer', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3>Economic & Sustainability Impact</h3>
                <p>LEED Gold infrastructure, economic resilience, and global super-regional context.</p>
              </div>
            </div>
            <button className={styles.cta}>Download Venue Specs</button>
          </div>
        );
      default:
        return <div>Content Not Found</div>;
    }
  };

  return (
    <>
      <div className={`${styles.overlay} ${getOverlayClass()}`} ref={overlayRef}>
        <button className={styles.closeBtn} onClick={handleClose}>
          <span>&times;</span>
        </button>
        <div className={styles.contentContainer} ref={contentRef}>
          {renderContent()}
        </div>
      </div>
      {showLiveNation && <LiveNationScreen onClose={() => setShowLiveNation(false)} />}
      {showPartnership && <LiveNationPartnershipScreen onClose={() => setShowPartnership(false)} />}
      {showHighlights && <PastHighlightsScreen onClose={() => setShowHighlights(false)} />}
      {showFoundingPartner && <FoundingPartnerScreen onClose={() => setShowFoundingPartner(false)} />}
      {showOfficialSponsor && <OfficialSponsorScreen onClose={() => setShowOfficialSponsor(false)} />}
      {showAudienceData && <AudienceDataScreen onClose={() => setShowAudienceData(false)} />}
      
      {showLuxury && <LuxuryFlagshipScreen onClose={() => setShowLuxury(false)} />}
      {showExperiential && <ExperientialFBScreen onClose={() => setShowExperiential(false)} />}
      {showPopUp && <PopUpActivationScreen onClose={() => setShowPopUp(false)} />}
      {showContext && <IndustryContextScreen onClose={() => setShowContext(false)} />}

      {showRetailCore && <RetailCoreScreen onClose={() => setShowRetailCore(false)} />}
      {showPerformingArts && <PerformingArtsScreen onClose={() => setShowPerformingArts(false)} />}
      {showExperientialFrontier && <ExperientialFrontierScreen onClose={() => setShowExperientialFrontier(false)} />}
      {showImpact && <HudsonYardsImpactScreen onClose={() => setShowImpact(false)} />}
    </>
  );
}
