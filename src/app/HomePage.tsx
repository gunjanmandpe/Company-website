"use client";
import IconCard from '../components/IconCard'
import HeroSlider from '../components/HeroSlider'
import OurWork from '../components/OurWork'
import AboutSection from '../components/home/AboutSection'
import ServicesSection from '../components/home/ServicesSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import FAQSection from '../components/home/FAQSection'

export default function HomePage() {
  return (
    <main className="main">
      {/* ── Hero Slider ─────────────────────────────────── */}
      <HeroSlider />

      {/* ── About ─────────────────────────────────────────── */}
      <AboutSection />

      {/* ── Services ──────────────────────────────────────── */}
      <ServicesSection />

      {/* ── Our Work ──────────────────────────────────────── */}
      <OurWork />

      {/* ── Reviews From Clients ────────────────────────── */}
      <TestimonialsSection />

      {/* ── FAQ ────────────────────────────────────────────– */}
      <FAQSection />

    </main>
  )
}
