import React, { useState, useEffect } from 'react';
import { X, Calendar, MessageSquare, Mail, Phone, CheckCircle, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function BookingModal({ isOpen, onClose }) {
  const [selectedType, setSelectedType] = useState('initial-consultation');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const mailtoUrl = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Initial Consultation Request: ${name || 'New Client'}`
  )}&body=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.firstName},\n\nI would like to arrange an initial online consultation.\n\nName: ${name}\nEmail: ${email}\nPreference: ${selectedType}\nNotes: ${notes}\n\nThank you.`
  )}`;

  const whatsappUrl = `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.firstName}, I would like to arrange an initial online consultation.\nName: ${name || ''}\nEmail: ${email || ''}\nNote: ${notes || ''}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#51483F]/60 dark:bg-black/70 backdrop-blur-xs transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#F7F3EC] dark:bg-[#23201C] rounded-3xl p-6 sm:p-8 border border-[#E8E2D7] dark:border-[#3A352E] shadow-2xl max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#51483F]/70 dark:text-[#C5BEB3] hover:text-[#51483F] dark:hover:text-[#EFEAE2] rounded-full hover:bg-[#E8E2D7]/60 dark:hover:bg-[#322D27] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="space-y-1 pr-8">
              <span className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-semibold">
                Online Psychotherapy
              </span>
              <h2 id="booking-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                Book an Initial Consultation
              </h2>
              <p className="text-xs sm:text-sm text-[#51483F]/80 dark:text-[#C5BEB3] font-light">
                A gentle 25–30 minute introductory video conversation to discuss your needs and answer your questions.
              </p>
            </div>

            {/* Quick Option Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider">
                Select Consultation Format
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedType('initial-consultation')}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                    selectedType === 'initial-consultation'
                      ? 'bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513] border-[#657563] dark:border-[#8FA286]'
                      : 'bg-white dark:bg-[#191715] text-[#51483F] dark:text-[#EFEAE2] border-[#E8E2D7] dark:border-[#3A352E] hover:bg-[#E8E2D7]/40 dark:hover:bg-[#2B2722]'
                  }`}
                >
                  <div className="font-medium">Video Introduction</div>
                  <div className={selectedType === 'initial-consultation' ? 'text-white/80 dark:text-[#161513]/75' : 'text-[#51483F]/60 dark:text-[#C5BEB3]'}>
                    Google Meet / Zoom
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedType('chat-enquiry')}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                    selectedType === 'chat-enquiry'
                      ? 'bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513] border-[#657563] dark:border-[#8FA286]'
                      : 'bg-white dark:bg-[#191715] text-[#51483F] dark:text-[#EFEAE2] border-[#E8E2D7] dark:border-[#3A352E] hover:bg-[#E8E2D7]/40 dark:hover:bg-[#2B2722]'
                  }`}
                >
                  <div className="font-medium">Direct Message</div>
                  <div className={selectedType === 'chat-enquiry' ? 'text-white/80 dark:text-[#161513]/75' : 'text-[#51483F]/60 dark:text-[#C5BEB3]'}>
                    WhatsApp / Email
                  </div>
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1">
                  Full Name <span className="text-[#657563] dark:text-[#A3B19A]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1">
                  Email Address <span className="text-[#657563] dark:text-[#A3B19A]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#51483F] dark:text-[#EFEAE2] uppercase tracking-wider mb-1">
                  Brief Note or Preferred Days/Times
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Weekdays mornings preferred; feeling overwhelmed with work transitions..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#3A352E] text-sm text-[#51483F] dark:text-[#EFEAE2] placeholder-[#51483F]/40 dark:placeholder-[#EFEAE2]/40 focus:outline-none focus:ring-2 focus:ring-[#A3B19A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer shadow-xs"
              >
                Proceed to Arrange Session
              </button>
            </form>

            <div className="pt-2 text-center text-xs text-[#51483F]/70 dark:text-[#C5BEB3] border-t border-[#E8E2D7] dark:border-[#35302A]">
              Prefer to write directly? Email{' '}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-[#657563] dark:text-[#A3B19A] underline">
                {BUSINESS_INFO.email}
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-6 py-4 text-center">
            <div className="w-14 h-14 rounded-full bg-[#657563]/15 dark:bg-[#A3B19A]/20 text-[#657563] dark:text-[#A3B19A] mx-auto flex items-center justify-center">
              <CheckCircle className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-[#51483F] dark:text-[#EFEAE2]">
                Thank You, {name}
              </h3>
              <p className="text-sm text-[#51483F]/80 dark:text-[#C5BEB3] font-light leading-relaxed">
                Your consultation request has been prepared. Choose how you would like to transmit it directly to {BUSINESS_INFO.firstName}:
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={mailtoUrl}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Default Email App</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#25D366] hover:bg-[#20b858] rounded-full transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-xs font-medium text-[#51483F]/70 dark:text-[#C5BEB3] hover:text-[#51483F] dark:hover:text-[#EFEAE2] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
