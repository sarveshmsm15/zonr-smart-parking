import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SolutionsSection from './components/SolutionsSection';
import HowItWorksSection from './components/HowItWorksSection';
import EcosystemRulerSection from './components/EcosystemRulerSection';
import BlueMarketplaceSection from './components/BlueMarketplaceSection';
import PlatformArchSection from './components/PlatformArchSection';
import Footer from './components/Footer';
import PartnerModal from './components/PartnerModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  const handleScrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Preloader />
      <Header
        onScrollTo={handleScrollTo}
        onOpenPartner={() => setPartnerModalOpen(true)}
      />

      <main>
        <HeroSection
          onScrollTo={handleScrollTo}
          onOpenPartner={() => setPartnerModalOpen(true)}
        />
        <SolutionsSection />
        <HowItWorksSection />
        <EcosystemRulerSection onScrollTo={handleScrollTo} />
        <BlueMarketplaceSection onOpenPartner={() => setPartnerModalOpen(true)} />
        <PlatformArchSection />
      </main>

      <Footer
        onScrollTo={handleScrollTo}
        onOpenPartner={() => setPartnerModalOpen(true)}
      />

      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
      />
    </>
  );
}
