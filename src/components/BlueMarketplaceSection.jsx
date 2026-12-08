import React from 'react';
import { ArrowDown, ArrowRight, Zap } from 'lucide-react';
import PillButton from './PillButton';
import { FLEX_CARDS, BUSINESS_STREAMS, ZONR_LINKS } from '../data/zonrData';
import './BlueMarketplaceSection.css';

function YellowTennisBall({ className }) {
  return (
    <div className={`zonr-blue-section__ball ${className}`} aria-hidden="true">
      <svg viewBox="0 0 54 54" fill="none">
        <circle cx="27" cy="27" r="24" fill="#FFF500" />
        <path
          d="M12 12C20 14 29 20 30 30C30 39 22 44 14 46"
          stroke="#A7A238"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M42 10C36 16 33 24 40 34C43 38 45 41 48 43"
          stroke="#A7A238"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function BlueMarketplaceSection({ onOpenPartner }) {
  return (
    <section id="partner-section" className="zonr-blue-section">
      <YellowTennisBall className="b1" />
      <YellowTennisBall className="b2" />
      <YellowTennisBall className="b3" />
      <YellowTennisBall className="b4" />

      <div className="zonr-blue-section__consult">
        <p className="p2-medium">LET&apos;S BUILD THE NETWORK TOGETHER</p>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.65rem' }}>
          <ArrowDown size={20} />
        </div>
        <h2 className="h4 zonr-blue-section__title">HAVE A SPACE OR CHARGER?</h2>
        <p className="p2-medium" style={{ maxWidth: '40rem', margin: '0.75rem auto 1.25rem', lineHeight: '145%' }}>
          WE WELCOME PRIVATE PARKING OWNERS, HOMEOWNERS WITH AUTHORISED EV CHARGERS, APARTMENT
          ASSOCIATIONS, MALLS, HOSPITALS, OPERATORS, MENTORS &amp; EARLY-STAGE INVESTORS.
        </p>
        <PillButton
          label="PARTNER WITH ZONR"
          onClick={() => onOpenPartner?.()}
          style={{
            '--bg-btn-color': 'var(--c-blue)',
            '--text-btn-color': 'var(--c-dark-white)',
            '--active-btn-color': 'var(--c-dark-blue)'
          }}
        />
      </div>

      <div className="zonr-blue-grid-header">
        <Zap size={24} />
        <h3 className="h5" style={{ marginTop: '0.5rem' }}>
          FLEXIBLE PARKING &amp; HOSTING
        </h3>
        <p className="p3-medium" style={{ marginTop: '0.35rem', opacity: 0.9 }}>
          SHORT STAYS. EXTENDED STAYS. AUTHORISED SHARED CHARGING.
        </p>
      </div>

      <div className="zonr-blue-cards">
        {FLEX_CARDS.map((card) => (
          <div key={card.title} className="zonr-flex-card">
            {card.popular && <span className="zonr-flex-card__popular p3-medium">MOST POPULAR</span>}
            <div>
              <p className="p2-medium">{card.title}</p>
              <h4 className="h6" style={{ marginTop: '0.75rem' }}>
                {card.price}
              </h4>
            </div>
            <p className="p3-medium" style={{ lineHeight: '140%' }}>
              {card.subtitle}
            </p>
            {card.action === 'partner' ? (
              <PillButton
                label={card.cta}
                onClick={() => onOpenPartner?.()}
                style={{
                  '--bg-btn-color': 'var(--c-blue)',
                  '--text-btn-color': 'var(--c-dark-white)',
                  '--active-btn-color': 'var(--c-dark-blue)'
                }}
              />
            ) : (
              <PillButton
                label={card.cta}
                href={ZONR_LINKS.playStore}
                target="_blank"
                style={{
                  '--bg-btn-color': 'var(--c-blue)',
                  '--text-btn-color': 'var(--c-dark-white)',
                  '--active-btn-color': 'var(--c-dark-blue)'
                }}
              />
            )}
          </div>
        ))}

        <a
          href={ZONR_LINKS.adminPlatform}
          target="_blank"
          rel="noopener noreferrer"
          className="zonr-flex-card zonr-flex-card--solid"
        >
          <span className="h7">EXPLORE WEB PLATFORM</span>
          <div className="zonr-circle-arrow-btn">
            <ArrowRight size={32} />
          </div>
          <span className="p3-medium">ZONR-ADMIN.NETLIFY.APP</span>
        </a>
      </div>

      <div className="zonr-biz-streams">
        <p className="p2-medium" style={{ textAlign: 'center' }}>
          THE BUSINESS MODEL • MULTIPLE WAYS TO CREATE VALUE
        </p>
        <div className="zonr-biz-streams__grid">
          {BUSINESS_STREAMS.map((stream) => (
            <div key={stream.num} className="zonr-biz-stream-item">
              <span className="h9">{stream.num}</span>
              <h4 className="p1-bold" style={{ marginTop: '0.45rem' }}>
                {stream.title}
              </h4>
              <p className="p3-medium" style={{ marginTop: '0.45rem', textTransform: 'none', lineHeight: '140%' }}>
                {stream.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
