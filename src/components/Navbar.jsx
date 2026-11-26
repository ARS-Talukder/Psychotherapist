import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function Navbar({ onOpenBooking, theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F3EC]/95 dark:bg-[#191715]/95 backdrop-blur-md shadow-xs border-b border-[#E8E2D7] dark:border-[#2E2A25]'
          : 'bg-[#F7F3EC] dark:bg-[#191715] border-b border-[#E8E2D7]/60 dark:border-[#2E2A25]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-serif text-2xl tracking-tight text-[#51483F] dark:text-[#EFEAE2] hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#51483F]/80 dark:text-[#EFEAE2]/80"
        >
          <a
            href="#about"
            className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#approach"
            className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
          >
            Approach
          </a>
          <a
            href="#how-it-works"
            className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#faq"
            className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Theme switcher + Primary action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#51483F] dark:text-[#EFEAE2] bg-[#E8E2D7]/60 dark:bg-[#2A2621] hover:bg-[#E8E2D7] dark:hover:bg-[#36312B] border border-[#E8E2D7] dark:border-[#3A342E] transition-colors cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-[#D9C79E]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="px-5 py-2.5 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-all duration-200 shadow-xs hover:shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Consultation
          </button>
        </div>

        {/* Mobile Controls: Theme Switcher & Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#51483F] dark:text-[#EFEAE2] bg-[#E8E2D7]/60 dark:bg-[#2A2621] border border-[#E8E2D7] dark:border-[#3A342E] transition-colors cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-[#D9C79E]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#51483F] dark:text-[#EFEAE2] hover:text-[#657563] dark:hover:text-[#A3B19A] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F3EC] dark:bg-[#191715] border-b border-[#E8E2D7] dark:border-[#2E2A25] px-6 pt-3 pb-6 shadow-md transition-all">
          <nav className="flex flex-col gap-4 text-base font-medium text-[#51483F] dark:text-[#EFEAE2]">
            <a
              href="#about"
              onClick={closeMenu}
              className="py-2 hover:text-[#657563] dark:hover:text-[#A3B19A] border-b border-[#E8E2D7]/40 dark:border-[#2E2A25]"
            >
              About
            </a>
            <a
              href="#approach"
              onClick={closeMenu}
              className="py-2 hover:text-[#657563] dark:hover:text-[#A3B19A] border-b border-[#E8E2D7]/40 dark:border-[#2E2A25]"
            >
              Approach
            </a>
            <a
              href="#how-it-works"
              onClick={closeMenu}
              className="py-2 hover:text-[#657563] dark:hover:text-[#A3B19A] border-b border-[#E8E2D7]/40 dark:border-[#2E2A25]"
            >
              How It Works
            </a>
            <a
              href="#faq"
              onClick={closeMenu}
              className="py-2 hover:text-[#657563] dark:hover:text-[#A3B19A] border-b border-[#E8E2D7]/40 dark:border-[#2E2A25]"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="py-2 hover:text-[#657563] dark:hover:text-[#A3B19A] border-b border-[#E8E2D7]/40 dark:border-[#2E2A25]"
            >
              Contact
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenBooking();
                }}
                className="w-full py-3 text-center text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer"
              >
                Book a Consultation
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
