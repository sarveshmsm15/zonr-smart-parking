import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, MapPin, Zap, ParkingSquare, Home } from 'lucide-react';
import PillButton from './PillButton';
import { SOLUTIONS_SLIDES, ZONR_LINKS } from '../data/zonrData';
import './SolutionsSection.css';

gsap.registerPlugin(ScrollTrigger);

function renderIcon(type) {
  switch (type) {
    case 'search':
      return <MapPin size={24} />;
    case 'bolt':
      return <Zap size={24} />;
    case 'space':
      return <ParkingSquare size={24} />;
    case 'homeCharge':
      return <Home size={24} />;
    default:
      return <MapPin size={24} />;
  }
}

export default function SolutionsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef(null);
  const current = SOLUTIONS_SLIDES[activeIdx];
  const progressPct = ((activeIdx + 1) / SOLUTIONS_SLIDES.length) * 100;

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const total = SOLUTIONS_SLIDES.length;
          const idx = Math.min(total - 1, Math.floor(self.progress * total));
          setActiveIdx((prev) => (prev !== idx ? idx : prev));
        }
      });
    });

    return () => mm.revert();
  }, []);

  const handleSelectSlide = (idx) => {
    setActiveIdx(idx);
    if (window.innerWidth >= 1025 && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      const targetY = trackTop + (idx / SOLUTIONS_SLIDES.length) * scrollable + 10;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section id="solutions" ref={trackRef} className="zonr-solutions-track">
      <div className="zonr-solutions">
        <div className="zonr-solutions__big-circle" aria-hidden="true" />

        <div className="zonr-solutions__header">
          <p className="p3-medium" style={{ color: 'var(--c-red)', marginBottom: '0.35rem' }}>
            ONE PLATFORM. MORE POSSIBILITIES FOR EVERY PARKING SPACE.
          </p>
          <h2 className="h4 zonr-solutions__title">OUR SOLUTIONS</h2>
          <div className="zonr-solutions__arrow">
            <ArrowDown size={18} />
          </div>
        </div>

        <div className="zonr-solutions__stage">
          <div className="zonr-solutions__left-meta">
            <div key={`num-${current.num}`} className="zonr-solutions__anim-text">
              <div className="zonr-solutions__counter">
                <span className="h4">{current.num}</span>
                <span className="p3-medium" style={{ opacity: 0.7 }}>
                  / 0{SOLUTIONS_SLIDES.length}
                </span>
              </div>
              <p className="p3-medium" style={{ color: 'var(--c-red)', marginTop: '0.2rem' }}>
                {current.tag}
              </p>
            </div>

            <div key={`desc-${current.num}`} className="zonr-solutions__anim-text">
              <div className="zonr-solutions__progress">
                <div
                  className="zonr-solutions__progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <h3 className="h8" style={{ color: 'var(--c-red)', marginBottom: '0.5rem' }}>
                {current.title}
              </h3>
              <p className="p3-medium" style={{ color: 'var(--c-red)', lineHeight: '145%' }}>
                {current.description}
              </p>
            </div>
          </div>

          <div className="zonr-solutions__circle-frame">
            {SOLUTIONS_SLIDES.map((slide, idx) => (
              <img
                key={slide.num}
                src={slide.image}
                alt={slide.title}
                className={`zonr-solutions__circle-img ${idx === activeIdx ? 'is-active' : ''}`}
              />
            ))}
          </div>

          <div className="zonr-solutions__orbital" role="tablist" aria-label="ZONR Solutions">
            {SOLUTIONS_SLIDES.map((slide, idx) => (
              <button
                key={slide.num}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`zonr-orbital-btn ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => handleSelectSlide(idx)}
                title={slide.title}
              >
                {renderIcon(slide.iconType)}
                <span className="p3-medium">{slide.num}</span>
              </button>
            ))}
          </div>

          <div className="zonr-solutions__tilted-cta">
            <PillButton
              label="GET PLATZZONR"
              href={ZONR_LINKS.playStore}
              target="_blank"
              style={{
                '--bg-btn-color': 'var(--c-red)',
                '--text-btn-color': 'var(--c-gray2)',
                '--active-btn-color': 'var(--c-dark-red)'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
