import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, AlertCircle } from 'lucide-react';
import PillButton from './PillButton';
import { checkRateLimit, submitPartnerInquiry } from '../utils/rateLimiter';

const ROLES = [
  'Parking Space Owner',
  'Home EV Charger Owner',
  'Apartment Association',
  'Shopping Mall / Commercial Property',
  'Parking Operator / EV Company',
  'Strategic Mentor / Investor'
];

export default function PartnerModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    role: ROLES[0],
    message: '',
    website: '' // honeypot
  });
  const [status, setStatus] = useState({ type: null, message: '', refId: null });
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const limit = checkRateLimit();
    if (!limit.allowed) setCooldown(limit.retryAfterSeconds);
  }, [isOpen]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: null, message: '', refId: null });

    try {
      const res = await submitPartnerInquiry(form);
      setStatus({
        type: 'success',
        message: res.message,
        refId: res.referenceId
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        city: '',
        role: ROLES[0],
        message: '',
        website: ''
      });
      setCooldown(10);
    } catch (err) {
      if (err.code === 'RATE_LIMITED') {
        setCooldown(err.retryAfterSeconds || 10);
      }
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit request.',
        refId: null
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="zonr-story-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Partner with ZONR"
    >
      <div className="zonr-story-modal__header">
        <span className="p2-medium">PARTNER &amp; NETWORK INQUIRY</span>
        <button
          type="button"
          className="zonr-story-modal__close"
          onClick={onClose}
          aria-label="Close partner modal"
        >
          <X size={24} />
        </button>
        <span className="p2-medium">WILDARION TECH</span>
      </div>

      <div
        className="zonr-story-modal__body"
        style={{ backgroundColor: 'var(--c-dark-white)', color: 'var(--c-red)' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div>
            <p className="p2-medium">LET&apos;S BUILD THE NETWORK TOGETHER</p>
            <h3 className="h5" style={{ marginTop: '0.75rem' }}>
              CONNECT YOUR SPACE OR CHARGER.
            </h3>
            <p className="p1-medium" style={{ marginTop: '1rem', lineHeight: '150%' }}>
              Whether you own an unused private driveway, represent an apartment association,
              operate commercial parking, host an authorised EV charger, or want to explore
              strategic mentorship and early-stage investment—let&apos;s connect.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--c-light-pink)',
              padding: '1.25rem',
              borderRadius: '0.65rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem'
            }}
          >
            <ShieldCheck size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
            <p className="p3-medium" style={{ textTransform: 'none', lineHeight: '145%' }}>
              Protected by sliding-window rate limiting (max 3 inquiries/min, 10s cooldown) and
              input sanitization. Only authorised spaces compliant with local &amp; building rules
              should be listed.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            backgroundColor: 'var(--c-gray1)',
            padding: '1.75rem',
            borderRadius: '0.75rem',
            border: '1px solid rgba(25, 132, 80,0.2)'
          }}
        >
          {/* Honeypot field */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
            style={{ display: 'none' }}
          />

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="p3-medium">FULL NAME *</span>
            <input
              required
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: '0.4rem',
                border: '1px solid rgba(25, 132, 80,0.35)',
                backgroundColor: '#fff',
                color: '#222',
                fontSize: '0.95rem'
              }}
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span className="p3-medium">EMAIL ADDRESS *</span>
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '0.4rem',
                  border: '1px solid rgba(25, 132, 80,0.35)',
                  backgroundColor: '#fff',
                  color: '#222',
                  fontSize: '0.95rem'
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span className="p3-medium">CITY / AREA</span>
              <input
                type="text"
                placeholder="e.g. Chennai / Bengaluru"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '0.4rem',
                  border: '1px solid rgba(25, 132, 80,0.35)',
                  backgroundColor: '#fff',
                  color: '#222',
                  fontSize: '0.95rem'
                }}
              />
            </label>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="p3-medium">PARTNERSHIP ROLE</span>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: '0.4rem',
                border: '1px solid rgba(25, 132, 80,0.35)',
                backgroundColor: '#fff',
                color: '#222',
                fontSize: '0.95rem'
              }}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="p3-medium">DETAILS (SPACES, CHARGER TYPE, OR PROPOSAL)</span>
            <textarea
              rows={3}
              placeholder="Tell us about your parking space, EV charger, property, or partnership interest..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: '0.4rem',
                border: '1px solid rgba(25, 132, 80,0.35)',
                backgroundColor: '#fff',
                color: '#222',
                fontSize: '0.95rem'
              }}
            />
          </label>

          {status.type && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                borderRadius: '0.45rem',
                backgroundColor:
                  status.type === 'success' ? 'rgba(43, 103, 134, 0.12)' : 'rgba(25, 132, 80, 0.12)',
                color: status.type === 'success' ? 'var(--c-blue)' : 'var(--c-red)'
              }}
            >
              <AlertCircle size={18} />
              <span className="p3-medium" style={{ textTransform: 'none' }}>
                {status.message}
              </span>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            <PillButton
              type="submit"
              disabled={submitting || cooldown > 0}
              label={
                submitting
                  ? 'SENDING...'
                  : cooldown > 0
                  ? `COOLDOWN (${cooldown}S)`
                  : 'SUBMIT INQUIRY'
              }
              style={{
                '--bg-btn-color': 'var(--c-red)',
                '--text-btn-color': 'var(--c-dark-white)',
                '--active-btn-color': 'var(--c-dark-red)'
              }}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
