import React from 'react';

export default function PillButton({
  label,
  onClick,
  href,
  target,
  rel,
  className = '',
  style = {},
  disabled = false,
  type = 'button'
}) {
  const inner = (
    <div className="button-wrap">
      <div className="button-wrap__content">
        <div className="button-wrap__left-circle">
          <div className="left-circle" />
        </div>
        <span className="button-wrap__text p2-medium">{label}</span>
        <div className="button-wrap__right-circle">
          <div className="right-circle" />
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={`pill-btn-trigger ${className}`}
        style={style}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`pill-btn-trigger ${className}`}
      style={style}
    >
      {inner}
    </button>
  );
}
