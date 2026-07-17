"use client";

import React from 'react';

const partnerLogos = [
  { src: '/royal-court-logo.png', alt: 'Royal Court' },
  { src: '/trimortal-logo.png', alt: 'Trimortal Ventures' },
  { src: '/prosumers-logo.png', alt: 'Prosumers Solar' },
];

export default function HeroPartnerStrip() {
  return (
    <section className="hero-partner-strip-section" aria-label="Trusted partners">
      <div className="container">
        <div className="hero-partner-row">
          {partnerLogos.map((logo) => (
            <div key={logo.alt} className="hero-partner-logo-wrap">
              <img src={logo.src} alt={logo.alt} className="hero-partner-large-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
