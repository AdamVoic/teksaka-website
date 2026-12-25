/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileCallBar } from './components/MobileCallBar';
import { RegistrationModal } from './components/RegistrationModal';
import { RegistrationSection } from './components/RegistrationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import type { ServiceItem } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const handleOpenRegistration = useCallback((serviceTitle = '') => {
    setPrefilledService(serviceTitle);
    setRegistrationModalOpen(true);
  }, []);

  const handleBookFromServiceModal = useCallback((serviceTitle: string) => {
    setSelectedService(null);
    setPrefilledService(serviceTitle);
    setRegistrationModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0B0C] text-[#F5F7F8]">
      <Header onOpenRegistration={() => handleOpenRegistration()} />

      <main>
        <Hero onOpenRegistration={() => handleOpenRegistration()} />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <WhyChooseUs />
        <ReviewsSection />
        <RegistrationSection selectedService={prefilledService} />
        <ContactSection />
      </main>

      <Footer onOpenRegistration={() => handleOpenRegistration()} />
      <MobileCallBar />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={handleBookFromServiceModal}
      />

      <RegistrationModal
        isOpen={registrationModalOpen}
        initialService={prefilledService}
        onClose={() => setRegistrationModalOpen(false)}
      />
    </div>
  );
}
