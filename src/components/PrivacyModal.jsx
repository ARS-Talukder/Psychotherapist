import React, { useEffect } from 'react';
import { X, ShieldCheck, Lock, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function PrivacyModal({ isOpen, onClose }) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#51483F]/60 dark:bg-black/70 backdrop-blur-xs transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#F7F3EC] dark:bg-[#23201C] rounded-3xl p-6 sm:p-10 border border-[#E8E2D7] dark:border-[#3A352E] shadow-2xl max-h-[88vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#51483F]/70 dark:text-[#C5BEB3] hover:text-[#51483F] dark:hover:text-[#EFEAE2] rounded-full hover:bg-[#E8E2D7]/60 dark:hover:bg-[#322D27] transition-colors cursor-pointer"
          aria-label="Close privacy notice"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6 text-[#51483F] dark:text-[#EFEAE2]">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#657563] dark:text-[#A3B19A] font-semibold">
              Confidentiality &amp; Data Protection
            </span>
            <h2 id="privacy-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold">
              Privacy Policy &amp; Therapeutic Discretion
            </h2>
            <p className="text-xs text-[#51483F]/70 dark:text-[#C5BEB3]">
              Practice of {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#51483F]/85 dark:text-[#EFEAE2]/85 leading-relaxed font-light">
            <div className="p-4 rounded-2xl bg-[#E8E2D7]/40 dark:bg-[#191715] border border-[#E8E2D7] dark:border-[#35302A] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#657563] dark:text-[#A3B19A] shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold text-[#51483F] dark:text-[#EFEAE2] block">Strict Confidentiality</strong>
                All personal details, clinical discussions, and communications shared during consultations remain strictly private in compliance with professional psychological codes of conduct and the European General Data Protection Regulation (GDPR).
              </div>
            </div>

            <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2] pt-2">
              1. Information Collected
            </h3>
            <p>
              When you submit a consultation enquiry, we collect your name, email address, optional contact number, and any notes you choose to share. This information is used solely to coordinate your introductory call and ongoing appointments.
            </p>

            <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2] pt-2">
              2. Use of Video Platforms
            </h3>
            <p>
              Online video consultations take place across secure end-to-end encrypted or privacy-certified conferencing solutions (such as Google Meet or Zoom). Sessions are never recorded without explicit, written client consent.
            </p>

            <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2] pt-2">
              3. Data Retention &amp; Your Rights
            </h3>
            <p>
              You have the right to request access to, correction of, or deletion of your personal records at any time. We do not sell, rent, or share personal client information with third parties or advertising brokers.
            </p>

            <h3 className="font-serif text-lg font-semibold text-[#51483F] dark:text-[#EFEAE2] pt-2">
              4. Contact for Privacy Inquiries
            </h3>
            <p>
              If you have any questions concerning data handling or therapeutic privacy, please email directly to{' '}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-[#657563] dark:text-[#A3B19A] underline font-medium">
                {BUSINESS_INFO.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-[#E8E2D7] dark:border-[#35302A] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-xs font-medium text-white dark:text-[#161513] bg-[#657563] hover:bg-[#536251] dark:bg-[#8FA286] dark:hover:bg-[#A3B19A] rounded-full transition-colors cursor-pointer"
            >
              Understood &amp; Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
