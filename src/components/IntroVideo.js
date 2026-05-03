'use client';
import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Volume2, VolumeX, Play, SkipForward } from 'lucide-react';
import styles from './IntroVideo.module.css';

export default function IntroVideo({ onComplete }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      // Play if it's paused
      if (videoRef.current.paused) {
        videoRef.current.play().catch(e => console.log('Autoplay blocked', e));
      }
    }
  };

  const introRef = useRef(null);

  const triggerCurtainReveal = () => {
    if (!introRef.current) {
      onComplete();
      return;
    }
    gsap.to(introRef.current, {
      scaleX: 0,
      skewY: 5,
      duration: 1.5,
      ease: "power1.inOut",
      transformOrigin: "left center",
      onComplete: onComplete
    });
  };

  const handleSkip = () => {
    triggerCurtainReveal();
  };

  const handleVideoEnd = () => {
    triggerCurtainReveal();
  };

  return (
    <div className={styles.introContainer} ref={introRef}>
      <video
        ref={videoRef}
        className={styles.videoBackground}
        autoPlay
        muted={isMuted}
        playsInline
        onEnded={handleVideoEnd}
        // Using the user-provided local video
        src="/yes.mp4" 
      />
      
      <div className={styles.controlsOverlay}>
        <div className={styles.branding}>
          <h1 className="luxury-text">American Dream</h1>
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.controlButton} onClick={toggleMute}>
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            <span>{isMuted ? 'Sound On' : 'Mute'}</span>
          </button>
          
          <button className={styles.controlButton} onClick={handleSkip}>
            <SkipForward size={24} />
            <span>Skip Intro</span>
          </button>
        </div>
      </div>
    </div>
  );
}
