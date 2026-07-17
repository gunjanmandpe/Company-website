"use client";
import React, { useState } from 'react';

export default function FAQSection() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqItems = [
    {
      question: 'What services does Plutuss Digital offer?',
      answer: 'We offer comprehensive digital marketing services including SEO, social media management, content creation, branding strategy, web development, and PPC campaigns to help your business grow online.'
    },
    {
      question: 'How long does SEO take to show results?',
      answer: 'SEO is a long-term strategy. Typically, you can expect to see initial results within 3-6 months, with significant improvements visible after 6-12 months, depending on competition and your starting point.'
    },
    {
      question: 'Do you provide website design and development?',
      answer: 'Yes, we provide full website design and development services. We create modern, responsive, and user-friendly websites optimized for conversions and search engines.'
    },
    {
      question: 'Can you manage our social media accounts?',
      answer: 'Absolutely! We manage social media accounts across all major platforms including Facebook, Instagram, LinkedIn, and Twitter. We create content, engage with followers, and track performance metrics.'
    },
    {
      question: 'Do you work with small businesses and startups?',
      answer: 'Yes! We work with businesses of all sizes, from startups to established companies. We tailor our services and pricing to fit your budget and business goals.'
    },
  ];

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <section className="faq-custom section py-5">
      <div className="container">
        <div className="faq-header text-center mb-5">
          <span className="section-label">FAQ</span>
          <h2 className="fw-bold mt-3">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="text-muted mt-3">Find answers to some of the most common questions about our digital marketing services.</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            <div className="faq-container">
              {faqItems.map((item, index) => (
                <div key={index} className={`faq-item ${expandedFAQ === index ? 'active' : ''}`}>
                  <div className="faq-header-item" onClick={() => toggleFAQ(index)}>
                    <h4 className="faq-question">{item.question}</h4>
                    <span className="faq-toggle">
                      <i className="bi bi-plus-lg"></i>
                    </span>
                  </div>
                  {expandedFAQ === index && (
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
