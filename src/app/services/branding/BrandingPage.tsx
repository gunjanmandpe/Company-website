"use client";

import Link from 'next/link'
import Image from 'next/image'
import PageBanner from '../../../components/PageBanner'

export default function BrandingPage() {
  const services = [
    { name: 'SEO Marketing', path: '/services/seo', icon: '📊' },
    { name: 'Content Marketing', path: '/services/content', icon: '📝' },
    { name: 'Social Marketing', path: '/services/social-media', icon: '👥' },
    { name: 'Branding & Design', path: '/services/branding', active: true, icon: '🎯' },
  ]

  return (
    <main className="service-page">
      <PageBanner title="Branding & Design" breadcrumbs={[{ label: 'Services', path: '/services' }, { label: 'Branding & Design' }]} />

      {/* Main Content */}
      <section className="service-content section py-5">
        <div className="container">
          <div className="row g-5 align-items-start">
            {/* Left: Service Image */}
            <div className="col-lg-7">
              <div className="service-img-wrapper" data-aos="fade-up" style={{ marginTop: '-0.10rem' }}>
                <Image src="/Brandingdesign.png" alt="Branding & Design" width={800} height={1200} className="service-img" style={{ maxHeight: '1500px', objectFit: 'cover', width: '90%', height: 'auto', borderRadius: '1rem' }} />
              </div>
            </div>

            {/* Right: Content + Sidebar */}
            <div className="col-lg-5">
              <div className="row g-4">
                {/* Main Description */}
                <div className="col-12">
                  <div className="service-description" data-aos="fade-up" data-aos-delay="100">
                    <h2 className="service-desc-title">Transform Your Brand</h2>
                    <p className="service-desc-text">
                      Your brand is the first impression your business makes. We design memorable brand identities that communicate your values, build credibility, and differentiate you from competitors. From logos to complete brand systems, every design is crafted with creativity and purpose.
                    </p>
                    <p className="service-desc-text">
                      Our branding solutions ensure consistency across every customer touchpoint, helping your business establish a professional and recognizable identity.
                    </p>
                    <h3 className="service-desc-subtitle mt-4 mb-3" style={{ fontSize: '1.25rem', fontWeight: 600 }}>Our Services:</h3>
                    <ul className="service-benefits">
                      <li><i className="bi bi-check-circle-fill"></i> Logo & Brand Identity Design</li>
                      <li><i className="bi bi-check-circle-fill"></i> Brand Guidelines Development</li>
                      <li><i className="bi bi-check-circle-fill"></i> Social Media Graphics</li>
                      <li><i className="bi bi-check-circle-fill"></i> Marketing & Print Materials</li>
                      <li><i className="bi bi-check-circle-fill"></i> UI/UX Design</li>
                      <li><i className="bi bi-check-circle-fill"></i> Packaging & Promotional Designs</li>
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
            <span className="service-section-tag">Why Choose Our Branding Services?</span>
            <h2 className="fw-bold">Branding That Builds Lasting Impact</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {[
              { title: 'Strategic Approach', text: 'We create brands with clear strategy, purpose, and direction.' },
              { title: 'Creative Design', text: 'Unique logos and visual identities that make your brand stand out.' },
              { title: 'Consistent Branding', text: 'A unified brand experience across every platform and touchpoint.' },
              { title: 'Dedicated Support', text: 'Expert guidance and personalized service at every stage of your branding journey.' },
            ].map((item, index) => (
              <div className="col-md-6 col-lg-3" key={item.title} data-aos="fade-up" data-aos-delay={index * 70}>
                <div className="content-card h-100 p-4">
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
            <span className="service-section-tag">Visual Brand Showcase</span>
            <h2 className="fw-bold">Brand Assets That Reflect Your Identity</h2>
          </div>

          <div className="branding-showcase-slider mb-5" data-aos="fade-up">
            <div className="branding-showcase-track">
              {['/brand1.jpeg', '/brand2.png', '/brand3.jpeg', '/brand5.jpeg'].map((src, index) => (
                <div className="branding-showcase-slide" key={`slide-${index}`}>
                  <img src={src} alt="Brand showcase" />
                </div>
              ))}
              {['/brand1.jpeg', '/brand2.png', '/brand3.jpeg', '/brand5.jpeg'].map((src, index) => (
                <div className="branding-showcase-slide" key={`slide-copy-${index}`}>
                  <img src={src} alt="Brand showcase" />
                </div>
              ))}
            </div>
          </div>

          <div className="row g-4 branding-showcase-cards" data-aos="fade-up" data-aos-delay="100">
            {[
              { title: 'Logo Systems', text: 'Clean, memorable logos and brand marks that work across digital and print.' },
              { title: 'Color & Typography', text: 'Polished palettes and type systems that strengthen recognition and tone.' },
              { title: 'Campaign Creatives', text: 'Posters, banners and visuals designed for high engagement and recall.' },
              { title: 'Brand Guidelines', text: 'A consistent brand playbook for every touchpoint, online and offline.' },
            ].map((item, index) => (
              <div className="col-md-6 col-lg-3" key={item.title}>
                <div className="content-card h-100 p-4 branding-showcase-card">
                  <h3 className="branding-showcase-card-title">{item.title}</h3>
                  <p className="branding-showcase-card-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="service-section-tag">Branding Services</span>
            <h2 className="fw-bold">Complete Branding Services</h2>
          </div>
          <div className="row g-4">
            {[
              { title: 'Logo Design', text: 'Unique brand logos crafted for recognition and trust.', accent: 'pink' },
              { title: 'Brand Identity', text: 'Colour, typography and visual systems for consistency.', accent: 'purple' },
              { title: 'Posters & Banners', text: 'Campaign and promotional creative for offline and online channels.', accent: 'blue' },
              { title: 'Political Branding', text: 'High-impact campaign visuals for leaders and activists.', accent: 'green' },
            ].map((item, index) => (
              <div className="col-sm-6 col-lg-3" key={item.title} data-aos="fade-up" data-aos-delay={index * 90}>
                <div className={`social-service-card h-100 p-4 accent-${item.accent}`}>
                  <h3 className="h5 mb-3">{item.title}</h3>
                  <p className="mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-5 text-center">
        <div className="container" data-aos="fade-up">
          <span className="service-section-tag">Ready To Build A Powerful Brand?</span>
          <h2 className="fw-bold">Create An Identity That Stands Out</h2>
          <p className="text-muted mb-4">From logos to campaign visuals, we create branding that makes an impact.</p>
          <Link href="/contact" className="service-cta-btn">
            Get Started <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </main>
  )
}
