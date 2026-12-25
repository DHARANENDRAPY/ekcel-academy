import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CSJourneySection from './components/CSJourneySection';
import LearningExperience from './components/LearningExperience';
import TestimonialsSection from './components/TestimonialsSection';
import ConversionSection from './components/ConversionSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import WhatsAppFloat from './components/WhatsAppFloat';
import IntroSplash from './components/IntroSplash';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ekcel-paper text-ekcel-ink">
      <IntroSplash />
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <CSJourneySection />
        <LearningExperience />
        <TestimonialsSection />
        <ConversionSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
