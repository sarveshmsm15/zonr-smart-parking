import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PillButton from './PillButton';
import { WORKFLOW_MODES, ZONR_LINKS } from '../data/zonrData';
import './HowItWorksSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorksSection() {
  const [mode, setMode] = useState('drivers');
  const trackRef = useRef(null);
  const cardsRef = useRef([]);

  const activeWorkflow = WORKFLOW_MODES[mode];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      const cards = cardsRef.current.filter(Boolean);
      const tilts = [-2.5, 1.8, -1.8, 2.5];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8
        }
      });

      cards.forEach((card, i) => {
        gsap.set(card, { y: 320, opacity: 0, rotate: 0, scale: 0.94 });
        tl.to(
          card,
          {
            y: i % 2 === 0 ? -8 : 10,
            opacity: 1,
            rotate: tilts[i],
            scale: 1,
            duration: 0.2,
            ease: 'power2.out'
          },
          i * 0.2
        );
      });

      // Hold all 4 cards visible on screen before unpinning to next section
      tl.to({}, { duration: 0.2 }, 0.8);
    });

    return () => mm.revert();
  }, [mode]);

  return (
    <section id="how-it-works" ref={trackRef} className="zonr-how-works-track">
      <div className="zonr-how-works">
        <div className="zonr-how-works__big-circle" aria-hidden="true" />

        <div className="zonr-how-works__header">
          <h2 className="h3" style={{ color: 'var(--c-red)' }}>
            HOW ZONR WORKS
          </h2>
          <p className="p2-medium" style={{ color: 'var(--c-red)' }}>
            {activeWorkflow.subtitle}
          </p>

          <div className="zonr-how-works__tabs" role="tablist" aria-label="Workflow role">
            {Object.entries(WORKFLOW_MODES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                className={`zonr-role-tab p3-medium ${mode === key ? 'is-active' : ''}`}
                onClick={() => setMode(key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="zonr-how-works__deck">
          {activeWorkflow.cards.map((card, idx) => (
            <article
              key={`${mode}-${card.num}`}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="zonr-process-card"
            >
              {idx === 0 && <span className="zonr-process-card__tab p3-medium">PROCESS</span>}

              <div className="zonr-process-card__top">
                <div className="h8">{card.num}</div>
                <h3 className="h8" style={{ marginTop: '0.25rem' }}>
                  {card.title}
                </h3>
                <p className="p3-medium zonr-process-card__desc">{card.description}</p>
              </div>

              <div className={`zonr-process-card__panel ${card.bgClass}`}>
                <span
                  className={`zonr-process-card__step-badge p3-medium ${
                    idx === activeWorkflow.cards.length - 1 ? 'is-final' : ''
                  }`}
                >
                  {idx + 1}
                </span>
                <img src={card.image} alt={card.title} />
              </div>
            </article>
          ))}
        </div>

        <div className="zonr-how-works__footer">
          <p className="p3-medium" style={{ color: 'var(--c-red)' }}>
            PRODUCT BUILT • APP PUBLISHED ON GOOGLE PLAY • NETWORK IN PROGRESS
          </p>
          <PillButton
            label="TRY PLATZZONR"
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
