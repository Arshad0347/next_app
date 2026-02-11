import TopHeader from '@/components/TopHeader'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import FacultySection from '@/components/FacultySection'
import AboutSection from '@/components/AboutSection'
import WhyChooseSection from '@/components/WhyChooseSection'
import MethodologySection from '@/components/MethodologySection'
import CoursesSection from '@/components/CoursesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import CTABanner from '@/components/CTABanner'
import ContactSection from '@/components/ContactSection'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'


export default function Home() {
  return (
    <main className="min-h-screen">
      <TopHeader />
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <FacultySection />
      <AboutSection />
      <WhyChooseSection />
      <MethodologySection />
      <CoursesSection />
      <TestimonialsSection />
      <CTABanner />
      <ContactSection />
      <Newsletter />
      <ScrollToTop />
      <Footer />
    </main>
  )
}