import HeroSection from '@/components/hero-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f2]">
      <HeroSection />
      {/* 
         Note: HeroSection now incorporates features, about, and testimonials 
         into a unified artistic grid layout matching the premium truck-art theme.
      */}
      <Footer />
    </main>
  )
}
