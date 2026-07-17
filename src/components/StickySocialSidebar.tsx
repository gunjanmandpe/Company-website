"use client";
import React from 'react';

export default function StickySocialSidebar() {
  return (
    <div className="sticky-social-sidebar">
      <a href="https://www.facebook.com/plutuss.digital" target="_blank" rel="noopener noreferrer" className="social-icon-link facebook" aria-label="Facebook">
        <i className="bi bi-facebook"></i>
      </a>
      <a href="https://www.instagram.com/plutussdigital/" target="_blank" rel="noopener noreferrer" className="social-icon-link instagram" aria-label="Instagram">
        <i className="bi bi-instagram"></i>
      </a>
      <a href="https://www.linkedin.com/company/plutussdigital" target="_blank" rel="noopener noreferrer" className="social-icon-link linkedin" aria-label="LinkedIn">
        <i className="bi bi-linkedin"></i>
      </a>
      <a href="https://www.youtube.com/@PlutussDigital?themeRefresh=" target="_blank" rel="noopener noreferrer" className="social-icon-link youtube" aria-label="YouTube">
        <i className="bi bi-youtube"></i>
      </a>
    </div>
  );
}
