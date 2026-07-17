"use client";

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type PageBannerProps = {
  title: string;
  breadcrumbs?: any[];
  backgroundImage?: string;
  mobileBackgroundImage?: string;
  bannerClass?: string;
  hideBreadcrumbs?: boolean;
}

export default function PageBanner({ title, breadcrumbs = [], backgroundImage, mobileBackgroundImage, bannerClass, hideBreadcrumbs }: PageBannerProps) {
  const [isInView, setIsInView] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const bannerRef = useRef(null)

  useEffect(() => {
    const banner = bannerRef.current
    if (!banner) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    )

    observer.observe(banner)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setIsMobile(window.innerWidth <= 576)
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 576)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Use mobile image on mobile screens if available, otherwise use default
  const bannerSrc = backgroundImage || '/banner.jpeg'
  const bannerAlt = backgroundImage ? 'Political hero banner' : 'Banner'

  return (
    <section
      ref={bannerRef}
      className={`page-banner sticky-banner ${isInView ? 'in-view' : ''} ${bannerClass || ''}`}
      aria-hidden={false}
    >
      <picture>
        {mobileBackgroundImage ? (
          <source media="(max-width: 576px)" srcSet={mobileBackgroundImage.replace(/ /g, '%20')} />
        ) : null}
        <img src={bannerSrc.replace(/ /g, '%20')} alt={bannerAlt} className="page-banner-img" />
      </picture>
      <div className="page-banner-overlay">
        <h1 className="page-banner-title">{title}</h1>
        {!hideBreadcrumbs && (
          <div className="page-banner-breadcrumbs">
            <Link href="/" className="breadcrumb-link">Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <div key={idx} className="breadcrumb-sep-wrap">
                <span className="breadcrumb-sep">›</span>
                {crumb.path ? (
                  <Link href={crumb.path} className="breadcrumb-link">{crumb.label}</Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

