import React from 'react';
import { Smartphone } from 'lucide-react';
import PillButton from './PillButton';
import { PLATZZONR_CAPABILITIES, EXPANSION_STAGES, ZONR_LINKS } from '../data/zonrData';
import './PlatformArchSection.css';

export default function PlatformArchSection() {
  return (
    <section id="platzzonr" className="zonr-arch-section">
      <div className="zonr-arch-dome">
        <div className="zonr-arch-hero">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Smartphone size={18} />
            <span className="p2-medium">EVERYTHING BEGINS WITH ONE APPLICATION</span>
          </div>

          <h2 className="h2" style={{ marginTop: '0.75rem' }}>
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-hover"
            >
              @PLATZZONR
            </a>
          </h2>

          <p className="p1-medium" style={{ maxWidth: '42rem', margin: '1.25rem auto 0' }}>
            PlatzZonr is the Android application powering the ZONR experience—published on Google
            Play with core parking discovery, reservations, space listing, and EV charging discovery.
          </p>

          <div className="zonr-arch-status">
            <span className="zonr-status-pill p3-medium">PRODUCT BUILT</span>
            <span className="zonr-status-pill p3-medium">APP PUBLISHED ON GOOGLE PLAY</span>
            <span className="zonr-status-pill p3-medium">MARKETPLACE NETWORK IN PROGRESS</span>
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <PillButton
              label="GET IT ON GOOGLE PLAY"
              href={ZONR_LINKS.playStore}
              target="_blank"
              style={{
                '--bg-btn-color': 'var(--c-red)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-red)'
              }}
            />
            <PillButton
              label="OPEN ZONR WEB APP"
              href={ZONR_LINKS.adminPlatform}
              target="_blank"
              style={{
                '--bg-btn-color': 'var(--c-blue)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-blue)'
              }}
            />
          </div>
        </div>

        <div className="zonr-cap-grid">
          {PLATZZONR_CAPABILITIES.map((cap, idx) => (
            <div key={cap} className="zonr-cap-item">
              <span className="p3-medium" style={{ opacity: 0.65 }}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="p2-medium" style={{ marginTop: '0.35rem', fontWeight: 700 }}>
                {cap}
              </p>
            </div>
          ))}
        </div>

        <div className="zonr-gallery-strip">
          <div className="zonr-gallery-card">
            <img src="./images/ecosystem-3d.jpg" alt="ZONR 3D connected mobility ecosystem" />
          </div>
          <div className="zonr-gallery-card">
            <img src="./images/mall-ev-charging.jpg" alt="EV charging at shopping mall" />
          </div>
          <div className="zonr-gallery-card">
            <img src="./images/home-ev-charging.jpg" alt="Home EV charger sharing" />
          </div>
          <div className="zonr-gallery-card">
            <img src="./images/apartment-bay.jpg" alt="Unused apartment parking bay" />
          </div>
        </div>

        <div className="zonr-expansion">
          <div style={{ textAlign: 'center' }}>
            <p className="p2-medium">OUR MARKET EXPANSION VISION</p>
            <h3 className="h5" style={{ marginTop: '0.5rem' }}>
              BUILT TO SCALE SUSTAINABLY
            </h3>
          </div>

          <div className="zonr-expansion__grid">
            {EXPANSION_STAGES.map((stage) => (
              <div key={stage.num} className="zonr-expansion__card">
                <span className="h8">{stage.num}</span>
                <h4 className="p1-bold" style={{ marginTop: '0.5rem' }}>
                  {stage.title}
                </h4>
                <p className="p3-medium" style={{ marginTop: '0.5rem', textTransform: 'none', lineHeight: '140%' }}>
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="zonr-qr-fullscreen">
          <div>
            <p className="p2-medium">PLATZZONR ANDROID APPLICATION</p>
            <h3 className="h2" style={{ marginTop: '0.5rem' }}>
              SCAN TO DOWNLOAD THE APP
            </h3>
          </div>

          <a
            href={ZONR_LINKS.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="zonr-qr-fullscreen__card"
            title="Scan QR code to download PlatzZonr on Google Play"
          >
            <img
              src="./images/platzzonr-qr.png"
              alt="Scan QR code to download PlatzZonr app"
              className="zonr-qr-fullscreen__img"
            />
          </a>

          <PillButton
            label="OPEN ON GOOGLE PLAY"
            href={ZONR_LINKS.playStore}
            target="_blank"
            style={{
              '--bg-btn-color': 'var(--c-red)',
              '--text-btn-color': 'var(--c-dark-white)',
              '--active-btn-color': 'var(--c-dark-red)'
            }}
          />
        </div>
      </div>
    </section>
  );
}
