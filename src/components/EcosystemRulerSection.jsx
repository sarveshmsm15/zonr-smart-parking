import React, { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, X } from 'lucide-react';
import PillButton from './PillButton';
import { ECOSYSTEM_STORIES } from '../data/zonrData';
import './EcosystemRulerSection.css';

export default function EcosystemRulerSection({ onScrollTo }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ visible: false, x: 0, y: 0 });

  const current = ECOSYSTEM_STORIES[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + ECOSYSTEM_STORIES.length) % ECOSYSTEM_STORIES.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % ECOSYSTEM_STORIES.length);

  return (
    <section id="ecosystem" className="zonr-ecosystem">
      <div className="zonr-ecosystem__blue-bottom" aria-hidden="true" />
      <div className="zonr-ecosystem__big-pink" aria-hidden="true" />
      <div className="zonr-ecosystem__big-cream" aria-hidden="true" />

      <div className="zonr-ecosystem__content">
        <p className="p2-medium" style={{ color: 'var(--c-red)' }}>
          PROBLEMS ARE CONNECTED OPPORTUNITIES
        </p>
        <div style={{ color: 'var(--c-red)', marginTop: '0.75rem' }}>
          <ArrowDown size={20} />
        </div>
        <h2 className="h4 zonr-ecosystem__title">
          PARKING &amp; EV CHARGING, CONNECTED.
        </h2>

        <div className="zonr-ruler-wrap">
          <p className="p2-medium" style={{ color: 'var(--c-red)', marginBottom: '1.25rem' }}>
            EXPLORE THE 08 ECOSYSTEM SCENARIOS
          </p>

          <div className="zonr-ruler-track">
            {ECOSYSTEM_STORIES.map((story, idx) => (
              <button
                key={story.id}
                type="button"
                className="zonr-ruler-node"
                onClick={() => setActiveIdx(idx)}
              >
                <div className="zonr-ruler-line">
                  <span className={`zonr-ruler-dot ${idx === activeIdx ? 'is-active' : ''}`} />
                </div>
                <span className="p3-medium" style={{ marginTop: '0.75rem', fontWeight: 700 }}>
                  {story.num}
                </span>
                <span className="p3-medium" style={{ marginTop: '0.15rem' }}>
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
            onClick={handlePrev}
            aria-label="Previous scenario"
          >
            <ArrowLeft size={18} />
          </button>

          <div
            className="zonr-quote-clickable"
            onClick={() => setModalOpen(true)}
            onMouseMove={(e) => setCursorPos({ visible: true, x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setCursorPos((prev) => ({ ...prev, visible: false }))}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setModalOpen(true)}
          >
            <p className="p3-medium" style={{ marginBottom: '0.75rem', opacity: 0.85 }}>
              {current.title}
            </p>
            <blockquote className="h7" style={{ lineHeight: '98%' }}>
              {current.headline}
            </blockquote>
            <p className="p3-medium" style={{ marginTop: '1rem', textDecoration: 'underline' }}>
              READ FULL SCENARIO ({current.num} / 0{ECOSYSTEM_STORIES.length})
            </p>
          </div>

          <button
            type="button"
            className="zonr-quote-arrow"
            onClick={handleNext}
            aria-label="Next scenario"
          >
            <ArrowRight size={18} />
          </button>
        </div>

        <div style={{ marginTop: '3rem' }}>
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

      {cursorPos.visible && (
        <div
          className="zonr-cursor-float"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
          aria-hidden="true"
        >
          READ A STORY
        </div>
      )}

      {modalOpen && (
        <div className="zonr-story-modal" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="zonr-story-modal__header">
            <span className="p2-medium">{current.shortName}</span>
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
                    borderTop: '1px solid rgba(227,53,41,0.25)'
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
