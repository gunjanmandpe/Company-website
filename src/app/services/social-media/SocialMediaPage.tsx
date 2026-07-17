"use client";

import Link from 'next/link'
import PageBanner from '../../../components/PageBanner'

export default function SocialMediaPage() {
  const services = [
    { name: 'SEO Marketing', path: '/services/seo', icon: '📊' },
    { name: 'Content Marketing', path: '/services/content', icon: '📝' },
    { name: 'Social Marketing', path: '/services/social-media', active: true, icon: '👥' },
    { name: 'PPC Advertising', path: '/services/branding', icon: '🎯' },
  ]

  return (
    <main className="service-page">
      <PageBanner title="Social Media Marketing" breadcrumbs={[{ label: 'Services', path: '/services' }, { label: 'Social Media' }]} />

      {/* Main Content */}
      <section className="service-content section py-5">
        <div className="container">
          <div className="row g-5 align-items-start">
            {/* Left: Service Image */}
            <div className="col-lg-7">
              <div className="service-img-wrapper" data-aos="fade-up" style={{ marginTop: '-0.10rem' }}>
                <img src="/socialmedia.png" alt="Social Media Marketing" className="service-img" style={{ maxHeight: '1000px', objectFit: 'cover', width: '90%', borderRadius: '1rem' }} />
              </div>
            </div>

            {/* Right: Content + Sidebar */}
            <div className="col-lg-5">
              <div className="row g-4">
                {/* Main Description */}
                <div className="col-12">
                  <div className="service-description" data-aos="fade-up" data-aos-delay="100">
                    <h2 className="service-desc-title">Social Media Marketing Strategy</h2>
                    <p className="service-desc-text">
                      Build a strong digital presence with strategic social media marketing that connects your brand with the right audience. We create engaging content, manage your social platforms, and execute campaigns that increase visibility, engagement, and customer loyalty. Our data-driven approach helps turn followers into valuable customers while strengthening your brand identity across every platform.
                    </p>
                    <p className="service-desc-text">
                      Using creative storytelling and performance analytics, we ensure your social media delivers measurable business growth and long-term success.
                    </p>
                    <ul className="service-benefits">
                      <li><i className="bi bi-check-circle-fill"></i> Social Media Strategy & Planning</li>
                      <li><i className="bi bi-check-circle-fill"></i> Content Creation & Creative Design</li>
                      <li><i className="bi bi-check-circle-fill"></i> Facebook, Instagram & LinkedIn Management</li>
                      <li><i className="bi bi-check-circle-fill"></i> Paid Social Media Advertising</li>
                      <li><i className="bi bi-check-circle-fill"></i> Community Management & Engagement</li>
                      <li><i className="bi bi-check-circle-fill"></i> Performance Tracking & Monthly Reports</li>
                    </ul>
                    <Link href="/contact" className="service-cta-btn mt-4">
                      Get Started <i className="bi bi-arrow-right ms-2"></i>
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="service-section-tag">Your Trusted Digital Growth Partner</span>
            <h2 className="fw-bold">Elevate Your Brand with Social Media Marketing</h2>
          </div>
          <div className="row g-4">
            {[
              { title: 'Proven Industry Expertise', text: 'With years of hands-on experience, we help political leaders, real estate brands, startups, and businesses build a strong digital presence through result-oriented marketing strategies that deliver measurable growth.', accent: 'pink' },
              { title: 'Data-Driven Marketing Strategies', text: 'Every campaign is built on in-depth market research, audience insights, competitor analysis, and performance data to ensure maximum reach, engagement, and return on investment.', accent: 'purple' },
              { title: 'Creative In-House Team', text: 'Our team of designers, content creators, video editors, and digital marketers collaborates to create impactful campaigns that strengthen your brand identity and captivate your audience.', accent: 'blue' },
              { title: 'Transparent Performance Reporting', text: 'Stay informed with detailed monthly reports covering campaign performance, audience growth, engagement metrics, lead generation, and ROI, giving you complete visibility into your marketing success.', accent: 'green' },
              { title: 'Dedicated Client Support', text: 'We believe in building long-term partnerships through personalized service, quick communication, proactive support, and customized digital solutions tailored to your business goals.', accent: 'pink' },
              { title: 'Deep Local Market Knowledge', text: 'With a strong understanding of consumer behavior and regional trends across Pune, PCMC, and Maharashtra, we create localized marketing campaigns that resonate with your target audience and drive better results.', accent: 'purple' },
            ].map((item, index) => (
              <div className="col-md-6 col-lg-4" key={item.title} data-aos="fade-up" data-aos-delay={index * 70}>
                <div className={`social-service-card h-100 p-4 accent-${item.accent}`}>
                  <h3 className="h5 mb-3">{item.title}</h3>
                  <p className="mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-5">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="service-section-tag">What We Offer</span>
            <h2 className="fw-bold">Social Media Marketing Services</h2>
          </div>
          <div className="row g-4">
            {[
              { title: 'Social Media Management', items: ['Content planning & posting', 'Profile optimization', 'Caption writing', 'Community engagement'] },
              { title: 'Creative Production', items: ['Graphic design & posters', 'Reels & video editing', 'Brand visuals', 'Campaign creatives'] },
              { title: 'Growth Strategy', items: ['Hashtag research', 'Reach optimization', 'Audience growth planning', 'Performance analytics'] },
              { title: 'Paid Advertising', items: ['Facebook & Instagram ads', 'Lead generation', 'Local targeting', 'ROI reporting'] },
            ].map((item, index) => (
              <div className="col-sm-6 col-lg-3" key={item.title} data-aos="fade-up" data-aos-delay={index * 80}>
                <div className="social-service-card h-100 p-4 accent-purple">
                  <h3 className="h5 mb-3">{item.title}</h3>
                  <ul className="social-service-list mb-0">
                    {item.items.map((line) => (
                      <li key={line}><span>{line}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="service-section-tag">Our Process</span>
            <h2 className="fw-bold">Simple, Transparent Social Media Workflow</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {[
              { step: 'Goal Understanding', desc: 'We understand your business goals, audience and growth expectations.' },
              { step: 'Strategy Planning', desc: 'Create a content roadmap, posting plan and engagement strategy.' },
              { step: 'Content Creation', desc: 'Design creatives, reels, captions and branding assets.' },
              { step: 'Posting & Growth', desc: 'Publish consistently and optimize interactions.' },
              { step: 'Reporting', desc: 'Provide monthly insights and performance improvements.' },
            ].map((item, index) => (
              <div className="col-md-6 col-lg-4" key={item.step} data-aos="fade-up" data-aos-delay={index * 70}>
                <div className="content-card h-100 p-4">
                  <h3 className="h5 mb-3">{item.step}</h3>
                  <p className="mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-5 text-center">
        <div className="container" data-aos="fade-up">
          <span className="service-section-tag">Ready To Boost Your Social Presence?</span>
          <h2 className="fw-bold">Partner With Plutuss Digital For Better Engagement</h2>
          <p className="text-muted mb-4">Grow your brand with creative content, community building and performance-led posting.</p>
          <Link href="/contact" className="service-cta-btn">
            Get Started <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </main>
  )
}


