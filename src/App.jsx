import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Approach from './components/Approach.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import FAQ from './components/FAQ.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import BookingModal from './components/BookingModal.jsx';
import PrivacyModal from './components/PrivacyModal.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // ignore storage access issues
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenBooking = () => setIsBookingOpen(true);
  const handleCloseBooking = () => setIsBookingOpen(false);

  const handleOpenPrivacy = () => setIsPrivacyOpen(true);
  const handleClosePrivacy = () => setIsPrivacyOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#51483F] dark:bg-[#191715] dark:text-[#EFEAE2] font-sans transition-colors duration-300 selection:bg-[#A3B19A]/30">
      {/* Navigation */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} />
        <About onOpenBooking={handleOpenBooking} />
        <Approach onOpenBooking={handleOpenBooking} />
        <HowItWorks onOpenBooking={handleOpenBooking} />
        <FAQ />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={handleOpenPrivacy}
        onOpenBooking={handleOpenBooking}
      />

      {/* Direct WhatsApp Floating Touchpoint */}
      <WhatsAppButton />

      {/* Interactive Booking / Consultation Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
      />

      {/* Therapeutic Discretion & Privacy Modal */}
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={handleClosePrivacy}
      />
    </div>
  );
}
