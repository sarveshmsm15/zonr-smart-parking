import React from 'react';
import { ZONR_LINKS } from '../data/zonrData';
import './Footer.css';

export default function Footer({ onScrollTo, onOpenPartner }) {
  return (
    <footer className="zonr-footer">
      <div className="zonr-footer__top">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <h2 className="h3" style={{ lineHeight: '85%' }}>
              ZONR
            </h2>
            <span className="p2-medium">
              SMART PARKING.
              <br />
              SEAMLESS JOURNEYS.
            </span>
          </div>

          <p className="p1-medium" style={{ marginTop: '1rem', maxWidth: '34rem' }}>
            Less searching. More moving. A connected parking and EV charging discovery marketplace
            developed by{' '}
            <a
              href={ZONR_LINKS.wildarion}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-hover"
              style={{ fontWeight: 700 }}
            >
              Wildarion Technologies
            </a>
            .
          </p>

          <div className="zonr-footer__founders">
            <div>
              <p className="p3-medium" style={{ opacity: 0.75 }}>
                FOUNDER
              </p>
              <p className="p1-bold" style={{ marginTop: '0.2rem' }}>
                M. SARVESH MARAN
              </p>
              <p className="p3-medium" style={{ marginTop: '0.2rem', textTransform: 'none' }}>
                Product builder at Wildarion Technologies
              </p>
            </div>

            <div>
              <p className="p3-medium" style={{ opacity: 0.75 }}>
                CO-FOUNDER
              </p>
              <p className="p1-bold" style={{ marginTop: '0.2rem' }}>
                KAVUSIK B.
              </p>
              <p className="p3-medium" style={{ marginTop: '0.2rem', textTransform: 'none' }}>
                Business &amp; Ecosystem Development
              </p>
            </div>
          </div>
        </div>

        <div className="zonr-footer__links-grid">
          <div className="zonr-footer__col">
            <button
              type="button"
              onClick={() => onScrollTo?.('#solutions')}
              className="p2-medium underline-hover"
              style={{ textAlign: 'left', width: 'fit-content' }}
            >
              SOLUTIONS
            </button>
            <button
              type="button"
              onClick={() => onScrollTo?.('#how-it-works')}
              className="p2-medium underline-hover"
              style={{ textAlign: 'left', width: 'fit-content' }}
            >
              HOW ZONR WORKS
            </button>
            <button
              type="button"
              onClick={() => onScrollTo?.('#ecosystem')}
              className="p2-medium underline-hover"
              style={{ textAlign: 'left', width: 'fit-content' }}
            >
              ECOSYSTEM SCENARIOS
            </button>
            <button
              type="button"
              onClick={() => onScrollTo?.('#platzzonr')}
              className="p2-medium underline-hover"
              style={{ textAlign: 'left', width: 'fit-content' }}
            >
              PLATZZONR APP
            </button>
            <button
              type="button"
              onClick={() => onOpenPartner?.()}
              className="p2-medium underline-hover"
              style={{ textAlign: 'left', width: 'fit-content' }}
            >
              PARTNER WITH US
            </button>
          </div>

          <div className="zonr-footer__col">
            <a
              href={ZONR_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="p2-medium underline-hover"
              style={{ width: 'fit-content' }}
            >
              GOOGLE PLAY STORE
            </a>
            <a
              href={ZONR_LINKS.adminPlatform}
              target="_blank"
              rel="noopener noreferrer"
              className="p2-medium underline-hover"
              style={{ width: 'fit-content' }}
            >
              ZONR WEB PLATFORM
            </a>
            <a
              href={ZONR_LINKS.wildarion}
              target="_blank"
              rel="noopener noreferrer"
              className="p2-medium underline-hover"
              style={{ width: 'fit-content' }}
            >
              WILDARION TECHNOLOGIES
            </a>
          </div>

          <a
            href={ZONR_LINKS.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="zonr-footer__qr-card"
            title="Scan and download PlatzZonr on Google Play"
          >
            <img
              src="./images/platzzonr-qr.png"
              alt="Scan QR code to download PlatzZonr app"
              className="zonr-footer__qr-img"
            />
            <span className="p3-medium" style={{ fontWeight: 700, color: 'var(--c-red)' }}>
              SCAN &amp; DOWNLOAD THE APP
            </span>
          </a>
        </div>
      </div>

      <div className="zonr-footer__bottom">
        <p className="p3-medium">© 2026 ZONR — WILDARION TECHNOLOGIES. ALL RIGHTS RESERVED.</p>
        <p className="p3-medium">
          FACILITIES, PRICING &amp; EV COMPATIBILITY VARY BY PROVIDER &amp; LOCATION.
        </p>
      </div>
    </footer>
  );
}
