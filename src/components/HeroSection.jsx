import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Smartphone, Globe, Mail } from 'lucide-react';
import PillButton from './PillButton';
import { ZONR_LINKS } from '../data/zonrData';
import './HeroSection.css';

export default function HeroSection({ onScrollTo, onOpenPartner }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="zonr-hero">
      <div className="zonr-hero__bg-media" aria-hidden="true">
        <img
          src="./images/smart-building-hero.jpg"
          alt="ZONR modern multi-storey smart parking and EV charging facility"
        />
        <div className="zonr-hero__bg-overlay" />
      </div>

      <div className="zonr-hero__top-row">
        <div className="zonr-hero__title-left hero-anim">
          <p className="p3-medium zonr-hero__kicker">WILDARION TECHNOLOGIES PRESENTS</p>
          <h1 className="h4">
            PARKING
            <br />
            SMARTER.
          </h1>
        </div>

        <div className="zonr-hero__title-right hero-anim">
          <p className="p3-medium zonr-hero__kicker">A CONNECTED PARKING &amp; EV CHARGING MARKETPLACE</p>
          <h2 className="h4">
            CHARGING EASIER.
            <br />
            MOVING BETTER.
          </h2>
        </div>
      </div>

      <div className="zonr-hero__center-spacer hero-anim">
        <div className="zonr-hero__badge-float p2-medium">
          <span className="zonr-hero__dot-live" />
          <span>ZONR — SMART PARKING. SEAMLESS JOURNEYS.</span>
        </div>
      </div>

      <div className="zonr-hero__bottom-grid">
        <div className="zonr-hero__social-links hero-anim">
          <a
            href={ZONR_LINKS.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="zonr-hero__social-btn"
            aria-label="Download PlatzZonr on Google Play"
            title="Download PlatzZonr"
          >
            <Smartphone size={18} />
          </a>
          <a
            href={ZONR_LINKS.adminPlatform}
            target="_blank"
            rel="noopener noreferrer"
            className="zonr-hero__social-btn"
            aria-label="Explore ZONR Platform"
            title="Explore ZONR Platform"
          >
            <Globe size={18} />
          </a>
          <button
            type="button"
            onClick={() => onOpenPartner?.()}
            className="zonr-hero__social-btn"
            aria-label="Partner with ZONR"
            title="Partner with ZONR"
          >
            <Mail size={18} />
          </button>
        </div>

        <div className="zonr-hero__summary hero-anim">
          <p className="p2-medium" style={{ lineHeight: '140%' }}>
            FINDING A PARKING SPACE SHOULDN&apos;T BE DIFFICULT. AND WHEN YOUR VEHICLE IS PARKED FOR
            HOURS, THAT TIME SHOULDN&apos;T BE WASTED. DISCOVER PARKING, RESERVE YOUR SPACE, FIND EV
            CHARGING, OR MAKE YOUR UNUSED BAY WORK FOR YOU.
          </p>
          <div className="zonr-hero__cta-row">
            <PillButton
              label="EXPLORE THE PLATFORM"
              href={ZONR_LINKS.adminPlatform}
              target="_blank"
              style={{
                '--bg-btn-color': 'var(--c-red)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-red)'
              }}
            />
            <PillButton
              label="DOWNLOAD PLATZZONR"
              href={ZONR_LINKS.playStore}
              target="_blank"
              style={{
                '--bg-btn-color': 'var(--c-blue)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-blue)'
              }}
            />
          </div>
        </div>

        <button
          type="button"
          className="zonr-hero__circle-cta hero-anim"
          onClick={() => onScrollTo?.('#solutions')}
        >
          <span className="p2-medium">OUR SOLUTIONS</span>
        </button>
      </div>

      <div className="zonr-hero__orb n1" aria-hidden="true" />
      <div className="zonr-hero__orb n2" aria-hidden="true" />
      <div className="zonr-hero__orb n3" aria-hidden="true" />
      <div className="zonr-hero__orb n4" aria-hidden="true" />
    </section>
  );
}
