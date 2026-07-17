"use client";
import { useEffect, useState, useRef } from 'react'

export default function HeroSlider() {
  const heroSlides = [
    {
      src: '/hero1.jpeg',
      mobileSrc: '/hero1.jpeg',
      badge: 'Trusted SEO & Marketing Experts',
      title: ['Make Your Brand Unforgettable'],
      description: 'At Plutuss Digital, we combine strategy, creativity, and marketing to help you earn attention, build trust, and grow with confidence.',
      circle: {
        label: 'Fast Launch',
        title: 'Creative campaigns live in 48 hours',
        details: 'Design, copy, and launch-ready strategy in one smooth delivery.',
      },
    },
    {
      src: '/hero2.png',
      mobileSrc: '/hero2.png',
      badge: 'Performance-Driven Creative Strategy',
      title: ['A Brand Beyond Comparison.'],
      description: 'Strategy, digital marketing, and creative execution we designed it for business to stand out not to blend in.',
      circle: {
        label: 'Campaign Pulse',
        title: 'Data-led ads that actually convert',
        details: 'We track performance and optimize every campaign for better ROI.',
      },
    },
    {
      src: '/hero3.png',
      mobileSrc: '/hero3.png',
      badge: 'Digital Growth Made Simple',
      title: ['Where Reputation Meets Growth.'],
      description: 'We help businesses become recognizable brands through strategy, creativity, and digital experiences that leave a lasting impression.',
      circle: {
        label: 'Brand Momentum',
        title: 'Consistent growth with smart storytelling',
        details: 'Engage users, build trust, and keep your audience moving forward.',
      },
    },
  ]

  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.playsInline = true;
      videoRef.current.play().catch((e) => console.log("Video play error:", e));
    }
  }, [isMobile])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length)
    }, 2800)

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 576)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [heroSlides.length])

  const heroSlide = heroSlides[activeIndex]


  return (
    <div className="dg-hero hero-bg-slider">
      <div className="hero-bg-slide" style={{ backgroundColor: '#000' }}>
        <video
          ref={videoRef}
          key={isMobile ? "mobile" : "desktop"}
          autoPlay
          loop
          muted
          playsInline
          className="page-banner-img"
        >
          <source src={isMobile ? "/mobile.mp4" : "/motion%20grahics.mp4"} type="video/mp4" />
        </video>
      </div>

      <div className="dg-overlay"></div>

      <div className="container position-relative">
      </div>
    </div>
  )
}

