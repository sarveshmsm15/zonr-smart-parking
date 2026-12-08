import React, { useEffect, useState } from 'react';
import { Smartphone, Globe, Mail } from 'lucide-react';
import { ZONR_LINKS } from '../data/zonrData';
import './Header.css';

const NAV_ITEMS = [
  { label: 'SOLUTIONS', target: '#solutions' },
  { label: 'HOW IT WORKS', target: '#how-it-works' },
  { label: 'ECOSYSTEM', target: '#ecosystem' },
  { label: 'PLATZZONR', target: '#platzzonr' },
  { label: 'PARTNER', target: '#partner-section' }
];

function YellowOrb({ className }) {
  return (
    <span className={`menu-hover-orb ${className}`} aria-hidden="true">
      <svg viewBox="0 0 54 54" fill="none">
        <circle cx="27" cy="27" r="18.4" fill="#41DC8E" />
        <path
          d="M16 12C22 13 31 18 32 28C32 37 24 42 18 44"
          stroke="#198450"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M39 12C36 16 34 23 39 30C41 32 42 34 44 36"
          stroke="#198450"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M45 24C39 27 23 32 9 30"
          stroke="#198450"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default function Header({ onOpenPartner, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    onScrollTo?.(target);
  };

  return (
    <header className="zonr-header">
      <div className="zonr-header__bar">
        <a
          href="#hero"
          className="zonr-header__logo"
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label="ZONR Home"
        >
          <svg width="42" height="28" viewBox="0 0 42 28" fill="none">
            <rect x="1" y="5" width="40" height="18" rx="9" stroke="#198450" strokeWidth="2.2" />
            <circle cx="13" cy="14" r="4.5" fill="#198450" />
            <path d="M23 9L29 9L23 19L29 19" stroke="#198450" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="zonr-header__wordmark">
            <span className="h10" style={{ letterSpacing: '0.02em' }}>ZONR</span>
            <span className="p3-medium" style={{ fontSize: '0.55rem', opacity: 0.85 }}>
              BY WILDARION
            </span>
          </div>
        </a>

        <nav className={`zonr-header__nav ${scrolled ? 'is-collapsed' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => handleNavClick(e, item.target)}
              className="p2-medium underline-hover"
              style={{ color: 'var(--c-red)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="zonr-header__top-cta p2-medium"
          onClick={() => onOpenPartner?.()}
        >
          PARTNER / APP
        </button>
      </div>

      <button
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className={`zonr-header__burger ${scrolled || menuOpen ? 'is-visible' : ''} ${
          menuOpen ? 'is-open' : ''
        }`}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
      </button>

      <div className={`zonr-cloud-menu ${menuOpen ? 'is-open' : ''}`}>
        <div className="zonr-cloud-menu__circle n1" />
        <div className="zonr-cloud-menu__circle n2" />
        <div className="zonr-cloud-menu__circle n3" />
        <div className="zonr-cloud-menu__circle n4" />
        <div className="zonr-cloud-menu__circle n5" />

        <div className="zonr-cloud-menu__inner">
          <nav className="zonr-cloud-menu__links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => handleNavClick(e, item.target)}
                className="zonr-cloud-menu__link h6"
              >
                {item.label}
                <YellowOrb className="orb-1" />
                <YellowOrb className="orb-2" />
              </a>
            ))}
          </nav>

          <div className="zonr-cloud-menu__footer">
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="zonr-social-circle"
              title="Download PlatzZonr on Google Play"
            >
              <Smartphone size={18} />
            </a>
            <a
              href={ZONR_LINKS.adminPlatform}
              target="_blank"
              rel="noopener noreferrer"
              className="zonr-social-circle"
              title="Explore ZONR Platform"
            >
              <Globe size={18} />
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPartner?.();
              }}
              className="zonr-social-circle"
              title="Contact & Partnerships"
            >
              <Mail size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
