"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = [
    {
      name: 'Trimortal Ventures',
      role: 'Founder',
      image: '/trimortal-logo.png',
      rating: 5,
      text: 'Plutuss Digital gave us exactly what we needed- a clean, modern website and consistent social media presence. Their strategy and support made a real difference.'
    },
    {
      name: 'Royal Court',
      role: 'CEO',
      image: '/royal-court-logo.png',
      rating: 5,
      text: 'We\'ve seen a great boost in visibility with Plutuss Digital. Their targeted campaigns and social media management helped us attract the right buyers.'
    },
    {
      name: 'Prosumers Solar Pvt. Ltd.',
      role: 'Director',
      image: '/prosumers-logo.png',
      rating: 5,
      text: 'Plutuss Digital transformed our online presence. From web design to social media, everything was handled with creativity and precision. Truly a game-changer!'
    },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % testimonials.length);
    }, 2500);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const activeTestimonial = testimonials[testimonialIndex] || testimonials[0];

  return (
    <section className="reviews-section section py-5">
      <div className="review-full-width-pink" />
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center gy-4">
          <div className="col-lg-6" data-aos="fade-up">
            <span className="section-label">Testimonials</span>
            <h2 className="review-heading">What Our Client Say About Us</h2>
            <div className="review-underline" />
            <p className="review-intro">
              Our clients&apos; success is our priority. We deliver innovative digital solutions and result-driven marketing strategies that help businesses grow, build stronger brands, and achieve measurable results.
            </p>
          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="120">
            <div className="review-large-wrap">
              <div className="review-card-stage">
                <div className="review-card-blank" />
                {activeTestimonial && (
                  <div className="review-main-card" key={testimonialIndex}>
                    <div className="review-card-header">
                      <div className="review-card-avatar">
                        <Image src={activeTestimonial.image} alt={activeTestimonial.name} width={64} height={64} style={{ objectFit: 'contain' }} />
                      </div>
                      <div className="review-card-meta">
                        <h4 className="review-card-name">{activeTestimonial.name}</h4>
                        <div className="review-card-role">{activeTestimonial.role}</div>
                      </div>
                      <div className="review-quote-mark">“”</div>
                    </div>
                    <p className="review-card-text">{activeTestimonial.text}</p>
                    <div className="reviews-dots mt-4 text-center">
                      {testimonials.map((_, i) => (
                        <button key={i} className={`dot ${testimonialIndex === i ? 'active' : ''}`} onClick={() => setTestimonialIndex(i)} aria-label={`Show review ${i + 1}`}></button>
                      ))}
                    </div>
                    <div className="review-plane-decor" />
                  </div>
                )}
              </div>

              <div className="review-navigation mt-4 d-flex justify-content-center gap-3">
                <button className="review-arrow prev" onClick={() => setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length)} aria-label="Previous review">‹</button>
                <button className="review-arrow next" onClick={() => setTestimonialIndex((testimonialIndex + 1) % testimonials.length)} aria-label="Next review">›</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
