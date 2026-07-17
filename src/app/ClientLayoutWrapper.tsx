"use client";
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import AOS from 'aos'
import 'aos/dist/aos.css'

import '../index.css'
import '../digimark-theme.css'
import '../digimark-pages.css'
import '../App.css'
import '../page-banner.css'
import '../site-theme.css'
import '../plutus-palette.css'
import '../our-expertise.css'
import '../seo-page.css'
import '../political-page.css'
import '../components/ClientLogoSection.css'

import TopNav from '../components/TopNav'
import Footer from '../components/Footer'
import FloatingWidgets from '../components/FloatingWidgets'
import StickySocialSidebar from '../components/StickySocialSidebar'

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/login'

  useEffect(() => {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 50 })
  }, [])

  return (
    <div className="site-shell">
      {!isLoginPage && <TopNav />}
      {children}
      {!isLoginPage && <Footer />}
      {!isLoginPage && <FloatingWidgets />}
      {!isLoginPage && <StickySocialSidebar />}
    </div>
  )
}
