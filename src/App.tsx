import { useCallback, useEffect, useState } from 'react';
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
import { StudioMapSection } from './components/StudioMapSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { StudioEditorModal } from './components/StudioEditorModal';
import { GeminiConciergeChat } from './components/GeminiConciergeChat';

function EleveExperience() {
  const [preselectedService, setPreselectedService] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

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
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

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
        <StudioMapSection />
      </main>

      <Footer
        onBookClick={handleBookScroll}
        onOpenStudioEditor={() => setEditorOpen(true)}
      />

      <FloatingActions
        onBookClick={() => handleBookScroll()}
        onOpenStudioEditor={() => setEditorOpen(true)}
        onOpenConcierge={() => setConciergeOpen(true)}
      />

      <StudioEditorModal open={editorOpen} onClose={() => setEditorOpen(false)} />
      <GeminiConciergeChat
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        onBookFromChat={handleBookScroll}
      />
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
