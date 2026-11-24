import { useCallback, useState } from 'react';
import { BrandConfigProvider } from './context/BrandConfigContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsAndAboutSection } from './components/StatsAndAboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BridalSection } from './components/BridalSection';
import { GallerySection } from './components/GallerySection';
import { ExperienceAndTestimonialsSection } from './components/ExperienceAndTestimonialsSection';
import { PackagesAndFaqSection } from './components/PackagesAndFaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { StudioEditorModal } from './components/StudioEditorModal';

function EleveExperience() {
  const [preselectedService, setPreselectedService] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);

  const handleBookScroll = useCallback((serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--studio-ivory)] text-[var(--studio-espresso)] pb-[52px] md:pb-0">
      <CustomCursor />
      <Navbar onBookClick={handleBookScroll} />

      <main>
        <HeroSection onBookClick={handleBookScroll} />
        <StatsAndAboutSection onBookClick={handleBookScroll} />
        <ServicesSection onBookService={handleBookScroll} />
        <BridalSection onBridalEnquiry={() => handleBookScroll('Bridal Makeup')} />
        <GallerySection />
        <ExperienceAndTestimonialsSection />
        <PackagesAndFaqSection onEnquirePackage={handleBookScroll} />
        <BookingSection preselectedService={preselectedService} />
      </main>

      <Footer
        onBookClick={handleBookScroll}
        onOpenStudioEditor={() => setEditorOpen(true)}
      />

      <FloatingActions
        onBookClick={() => handleBookScroll()}
        onOpenStudioEditor={() => setEditorOpen(true)}
      />

      <StudioEditorModal open={editorOpen} onClose={() => setEditorOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrandConfigProvider>
      <EleveExperience />
    </BrandConfigProvider>
  );
}
