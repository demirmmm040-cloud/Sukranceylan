import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {GoogleReviewsSection} from './components/GoogleReviewsSection';
import {HeroSection} from './components/HeroSection';
import {InstagramGallerySection} from './components/InstagramGallerySection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseSection} from './components/WhyChooseSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#30343B]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <GoogleReviewsSection />
        <InstagramGallerySection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
