import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowLeft, ArrowRight, X } from 'lucide-react';
import PillButton from './PillButton';
import { ECOSYSTEM_STORIES } from '../data/zonrData';
import './EcosystemRulerSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function EcosystemRulerSection({ onScrollTo }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ visible: false, x: 0, y: 0 });
  const trackRef = useRef(null);
  const wheelLockRef = useRef(false);

  const current = ECOSYSTEM_STORIES[activeIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const total = ECOSYSTEM_STORIES.length;
          const idx = Math.min(total - 1, Math.floor(self.progress * total));
          setActiveIdx((prev) => (prev !== idx ? idx : prev));
        }
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const jumpToIdx = (idx) => {
    const clamped = (idx + ECOSYSTEM_STORIES.length) % ECOSYSTEM_STORIES.length;
    setActiveIdx(clamped);
    if (trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetY = trackTop + (clamped / ECOSYSTEM_STORIES.length) * scrollable + 8;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="ecosystem" ref={trackRef} className="zonr-ecosystem-track">
      <div className="zonr-ecosystem">
        <div className="zonr-ecosystem__blue-bottom" aria-hidden="true" />
        <div className="zonr-ecosystem__big-pink" aria-hidden="true" />
        <div className="zonr-ecosystem__big-cream" aria-hidden="true" />

        <div className="zonr-ecosystem__content">
          <p className="p2-medium" style={{ color: 'var(--c-red)' }}>
            PROBLEMS ARE CONNECTED OPPORTUNITIES
          </p>
          <div style={{ color: 'var(--c-red)', marginTop: '0.5rem' }}>
            <ArrowDown size={18} />
          </div>
          <h2 className="h4 zonr-ecosystem__title">
            PARKING &amp; EV CHARGING, CONNECTED.
          </h2>

          <div className="zonr-ruler-wrap">
            <p className="p3-medium" style={{ color: 'var(--c-red)', marginBottom: '0.85rem' }}>
              EXPLORE THE 08 ECOSYSTEM SCENARIOS
            </p>

            <div className="zonr-ruler-track">
              {ECOSYSTEM_STORIES.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  className="zonr-ruler-node"
                  onClick={() => jumpToIdx(idx)}
                >
                  <div className="zonr-ruler-line">
                    <span className={`zonr-ruler-dot ${idx === activeIdx ? 'is-active' : ''}`} />
                  </div>
                  <span className="p3-medium" style={{ marginTop: '0.55rem', fontWeight: 700 }}>
                    {story.num}
                  </span>
                  <span className="p3-medium" style={{ marginTop: '0.1rem' }}>
                    {story.shortName}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="zonr-quote-stage">
            <button
              type="button"
              className="zonr-quote-arrow"
              onClick={() => jumpToIdx(activeIdx - 1)}
              aria-label="Previous scenario"
            >
              <ArrowLeft size={18} />
            </button>

            <div
              key={current.id}
              className="zonr-quote-clickable zonr-quote-anim"
              onClick={() => {
                setCursorPos({ visible: false, x: 0, y: 0 });
                setModalOpen(true);
              }}
              onMouseMove={(e) => {
                if (!modalOpen) setCursorPos({ visible: true, x: e.clientX, y: e.clientY });
              }}
              onMouseLeave={() => setCursorPos((prev) => ({ ...prev, visible: false }))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setCursorPos({ visible: false, x: 0, y: 0 });
                  setModalOpen(true);
                }
              }}
            >
              <p className="p3-medium" style={{ marginBottom: '0.5rem', opacity: 0.85 }}>
                {current.title}
              </p>
              <blockquote className="h7" style={{ lineHeight: '98%' }}>
                {current.headline}
              </blockquote>
              <p className="p3-medium" style={{ marginTop: '0.85rem', textDecoration: 'underline' }}>
                READ FULL SCENARIO ({current.num} / 0{ECOSYSTEM_STORIES.length})
              </p>
            </div>

            <button
              type="button"
              className="zonr-quote-arrow"
              onClick={() => jumpToIdx(activeIdx + 1)}
              aria-label="Next scenario"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ marginTop: '1.75rem' }}>
            <PillButton
              label="PARTNER & DURATIONS"
              onClick={() => onScrollTo?.('#partner-section')}
              style={{
                '--bg-btn-color': 'var(--c-blue)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-blue)'
              }}
            />
          </div>
        </div>
      </div>

      {cursorPos.visible && !modalOpen && (
        <div
          className="zonr-cursor-float"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
          aria-hidden="true"
        >
          READ A STORY
        </div>
      )}

      {modalOpen && (
        <div
          className="zonr-story-modal"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onWheel={(e) => {
            if (Math.abs(e.deltaY) > 25 && !wheelLockRef.current) {
              wheelLockRef.current = true;
              if (e.deltaY > 0) jumpToIdx(activeIdx + 1);
              else jumpToIdx(activeIdx - 1);
              setTimeout(() => {
                wheelLockRef.current = false;
              }, 320);
            }
          }}
        >
          <div className="zonr-story-modal__header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => jumpToIdx(activeIdx - 1)}
                aria-label="Previous scenario"
                style={{
                  color: 'var(--c-dark-white)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.25rem'
                }}
              >
                <ArrowLeft size={18} />
              </button>
              <span className="p2-medium">{current.shortName}</span>
              <button
                type="button"
                onClick={() => jumpToIdx(activeIdx + 1)}
                aria-label="Next scenario"
                style={{
                  color: 'var(--c-dark-white)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.25rem'
                }}
              >
                <ArrowRight size={18} />
              </button>
            </div>
            <button
              type="button"
              className="zonr-story-modal__close"
              onClick={() => setModalOpen(false)}
              aria-label="Close scenario modal"
            >
              <X size={24} />
            </button>
            <span className="p2-medium">
              {current.num}-0{ECOSYSTEM_STORIES.length}
            </span>
          </div>

          <div className="zonr-story-modal__body">
            <div className="zonr-story-modal__img-wrap">
              <img src={current.image} alt={current.title} />
            </div>

            <div className="zonr-story-modal__right">
              <div>
                <p className="p2-medium" style={{ opacity: 0.85 }}>
                  {current.tag}
                </p>
                <h3 className="h6" style={{ marginTop: '1rem' }}>
                  {current.title}
                </h3>
                <p className="h8" style={{ marginTop: '1.25rem', lineHeight: '110%' }}>
                  {current.headline}
                </p>
              </div>

              <div>
                <p className="p1-medium" style={{ lineHeight: '150%' }}>
                  {current.body}
                </p>
                <p
                  className="p3-medium"
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(25, 132, 80,0.25)'
                  }}
                >
                  {current.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
