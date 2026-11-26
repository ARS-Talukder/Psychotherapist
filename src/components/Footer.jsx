import React from 'react';
import { Mail, Phone, MessageSquare, ArrowUp, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function Footer({ onOpenPrivacy, onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#E8E2D7] dark:bg-[#211E1A] text-[#51483F] dark:text-[#EFEAE2] border-t border-[#D9D1C3] dark:border-[#322D27] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#D9D1C3] dark:border-[#322D27]">
          {/* Brand & Summary */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              className="font-serif text-2xl font-bold tracking-tight text-[#51483F] dark:text-[#EFEAE2] hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors inline-block"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-semibold">
              Online Psychotherapy &amp; Counselling
            </p>
            <p className="text-sm text-[#51483F]/80 dark:text-[#C5BEB3] leading-relaxed font-light max-w-md">
              A compassionate, non-judgmental space for adults seeking emotional guidance, self-understanding, and personal growth. Based in {BUSINESS_INFO.location}, working with clients online across {BUSINESS_INFO.regionScope}.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 text-xs font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer shadow-xs"
              >
                Book a Consultation
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#51483F] dark:text-[#EFEAE2]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#51483F]/80 dark:text-[#C5BEB3]">
              <li>
                <a href="#home" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  About {BUSINESS_INFO.firstName}
                </a>
              </li>
              <li>
                <a href="#approach" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  Psychotherapy Approach
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors">
                  Contact &amp; Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#51483F] dark:text-[#EFEAE2]">
              Contact Details
            </h4>
            <ul className="space-y-3 text-sm text-[#51483F]/85 dark:text-[#EFEAE2]/85">
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#657563] dark:text-[#A3B19A] shrink-0" />
                  <span className="break-all">{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#657563] dark:text-[#A3B19A] shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
                </a>
              </li>
              <li className="pt-2 text-xs text-[#51483F]/70 dark:text-[#C5BEB3]">
                Location: {BUSINESS_INFO.location} · Consultations online worldwide via encrypted video
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#51483F]/70 dark:text-[#C5BEB3]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#657563] dark:hover:text-[#A3B19A] underline cursor-pointer transition-colors"
            >
              Privacy Policy &amp; Confidentiality
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-[#657563] dark:hover:text-[#A3B19A] transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
