import React, { useState } from 'react';
import { ArrowDown, MapPin, Zap, ParkingSquare, Home } from 'lucide-react';
import PillButton from './PillButton';
import { SOLUTIONS_SLIDES, ZONR_LINKS } from '../data/zonrData';
import './SolutionsSection.css';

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
  const current = SOLUTIONS_SLIDES[activeIdx];
  const progressPct = ((activeIdx + 1) / SOLUTIONS_SLIDES.length) * 100;

  return (
    <section id="solutions" className="zonr-solutions">
      <div className="zonr-solutions__big-circle" aria-hidden="true" />

      <div className="zonr-solutions__header">
        <p className="p2-medium" style={{ color: 'var(--c-red)', marginBottom: '0.5rem' }}>
          ONE PLATFORM. MORE POSSIBILITIES FOR EVERY PARKING SPACE.
        </p>
        <h2 className="h2 zonr-solutions__title">OUR SOLUTIONS</h2>
        <div className="zonr-solutions__arrow">
          <ArrowDown size={22} />
        </div>
      </div>

      <div className="zonr-solutions__stage">
        <div className="zonr-solutions__left-meta">
          <div>
            <div className="zonr-solutions__counter">
              <span className="h3">{current.num}</span>
              <span className="p2-medium" style={{ opacity: 0.7 }}>
                / 0{SOLUTIONS_SLIDES.length}
              </span>
            </div>
            <p className="p3-medium" style={{ color: 'var(--c-red)', marginTop: '0.25rem' }}>
              {current.tag}
            </p>
          </div>

          <div>
            <div className="zonr-solutions__progress">
              <div
                className="zonr-solutions__progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <h3 className="h7" style={{ color: 'var(--c-red)', marginBottom: '0.75rem' }}>
              {current.title}
            </h3>
            <p className="p2-medium" style={{ color: 'var(--c-red)', lineHeight: '140%' }}>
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
              onClick={() => setActiveIdx(idx)}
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
    </section>
  );
}
