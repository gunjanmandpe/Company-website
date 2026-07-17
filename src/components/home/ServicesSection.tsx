"use client";


import React, { useEffect } from 'react';
import Image from 'next/image';

export default function ServicesSection() {
  const serviceSlides = [
    {
      title: 'Social Marketing',
      description: 'Content and campaigns that build communities—not just followers.',
      image: '/service1.webp',
      path: '/services/social-media',
      points: [
        "Social Media Strategy",
        "Content Creation",
        "Paid Social Advertising",
        "Community Engagement"
      ]
    },
    {
      title: 'Branding & Strategy',
      description: 'Build a brand that stands out and earns lasting trust.',
      image: '/service2.webp',
      path: '/services/branding',
      points: [
        "Brand Identity Design",
        "Market Positioning",
        "Brand Strategy",
        "Creative Visual Design"
      ]
    },
    {
      title: 'SEO Marketing',
      description: 'Improve visibility, rankings, and long-term organic growth.',
      image: '/service3.webp',
      path: '/services/seo',
      points: [
        "Keyword Research",
        "On-Page SEO",
        "Technical SEO",
        "Link Building"
      ]
    },
    {
      title: 'Content Creation',
      description: 'Create engaging content that attracts, informs, and converts.',
      image: '/service4.webp',
      path: '/services/content',
      points: [
        "Website Content",
        "Blog Writing",
        "Social Media Content",
        "Copywriting"
      ]
    },
    {
      title: 'Web & Tech Development',
      description: 'Modern, fast, and scalable digital solutions for your business.',
      image: '/service5.webp',
      path: '/services/web',
      points: [
        "Website Development",
        "UI/UX Design",
        "Responsive Websites",
        "Website Maintenance"
      ]
    },
    {
      title: 'Performance Marketing',
      description: 'Data-driven campaigns focused on measurable business results.',
      image: '/service6.webp',
      path: '/services/performance',
      points: [
        "Google Ads",
        "Meta Ads",
        "Lead Generation",
        "Conversion Optimization"
      ]
    },
  ];

  // Reveal left and right service cards from bottom after mount
  useEffect(() => {
    const cols = document.querySelectorAll('.services-grid .big-service-col');
    const sideIndices = [0, 2];

    const applyReveal = (col: Element) => {
      const card = col.querySelector('.big-service-card') as HTMLElement | null;
      if (card) {
        card.classList.remove('reveal-from-bottom');
        // force reflow then add to restart animation
        void card.offsetWidth;
        card.classList.add('reveal-from-bottom');
        // also add fallback active class after a short delay to trigger transitions
        setTimeout(() => card.classList.add('active-fallback'), 120);
      }
      const items = Array.from(col.querySelectorAll('.big-service-list ul li')) as HTMLElement[];
      items.forEach((it, idx) => {
        it.classList.remove('reveal-from-bottom-fast');
        void it.offsetWidth;
        setTimeout(() => {
          it.classList.add('reveal-from-bottom-fast');
          setTimeout(() => it.classList.add('active-fallback'), 60 + idx * 40);
        }, 80 + idx * 60);
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            applyReveal(e.target);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

      sideIndices.forEach(i => {
        const col = cols[i];
        if (col) io.observe(col);
      });
      return () => io.disconnect();
    } else {
      // fallback: apply immediately
      sideIndices.forEach(i => {
        const col = cols[i];
        if (col) applyReveal(col);
      });
    }
  }, []);

  return (
    <section className="services-offer section py-5">
      <div className="container" data-aos="fade-up">
        <div className="services-header text-center mb-5">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Everything Your Brand Needs to Grow</h2>
          <p className="section-description">From strategy to execution, Plutus Digital crafts premium marketing, creative, and web solutions that drive measurable growth.</p>
        </div>
        <div className="services-grid">
            {serviceSlides.map((s, i) => (
              <div className="big-service-col" key={s.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <div
                  className="big-service-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => window.location.href = s.path}
                >
                  <div className="big-service-top">
                    <div className="big-service-icon">
                      <Image src={s.image} alt={s.title} width={72} height={72} style={{ objectFit: 'contain' }} />
                    </div>
                    <h3 className="big-service-title">{s.title}</h3>
                    <p className="big-service-sub">{s.description}</p>
                  </div>

                  <div className="big-service-divider" />

                  <div className="big-service-list p-4">
                    <ul>
                      {s.points?.map((point, idx) => (
                        <li key={idx}><i className="bi bi-arrow-return-right me-2"></i> {point}</li>
                      ))}
                    </ul>
                    <span className="big-service-arrow"> <i className="bi bi-arrow-up-right-circle"></i> </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
