import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ballRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        }
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          ballRef.current,
          { scale: 0.4, opacity: 0, rotate: -35 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.45'
        )
        .to({}, { duration: 0.45 })
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: 'cubic-bezier(0.24, 1, 0.36, 1)'
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      onClick={() => {
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power3.inOut',
          onComplete: () => {
            setDone(true);
            onComplete?.();
          }
        });
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-preloader)',
        backgroundColor: 'var(--c-gray1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}
    >
      <div ref={ballRef} style={{ marginBottom: '1.25rem' }}>
        <svg width="64" height="64" viewBox="0 0 54 54" fill="none">
          <circle cx="27" cy="27" r="22" fill="#FFF500" />
          <path
            d="M14 14C22 18 28 24 27 36"
            stroke="#A7A238"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M40 14C34 20 33 28 40 38"
            stroke="#A7A238"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <text
            x="27"
            y="32"
            textAnchor="middle"
            fill="#E33529"
            fontFamily="Bayon, sans-serif"
            fontSize="16"
          >
            Z
          </text>
        </svg>
      </div>

      <div
        ref={titleRef}
        style={{
          fontFamily: 'Bayon, sans-serif',
          fontSize: 'clamp(4rem, 7.875rem, 8.5rem)',
          lineHeight: '80%',
          letterSpacing: '-0.02em',
          color: 'var(--c-red)',
          textAlign: 'center',
          textTransform: 'uppercase'
        }}
      >
        ZONR
      </div>

      <p
        ref={descRef}
        className="p2-medium"
        style={{
          position: 'absolute',
          bottom: '1.75rem',
          color: 'var(--c-red)',
          textAlign: 'center',
          padding: '0 1rem'
        }}
      >
        SMART PARKING. SEAMLESS JOURNEYS. • WILDARION TECHNOLOGIES
      </p>
    </div>
  );
}
