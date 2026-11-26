import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content.js';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <aside
      aria-label="Direct WhatsApp contact"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
    >
      {/* Gentle helper bubble */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F3EC] dark:bg-[#23201C] text-[#51483F] dark:text-[#EFEAE2] border border-[#E8E2D7] dark:border-[#3A352E] shadow-md text-xs font-medium animate-fade-in">
          <span>Chat with {BUSINESS_INFO.firstName} on WhatsApp</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-[#51483F]/60 dark:text-[#C5BEB3] hover:text-[#51483F] dark:hover:text-[#EFEAE2]"
            aria-label="Dismiss message tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating button */}
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        aria-label={`Chat directly on WhatsApp with ${BUSINESS_INFO.name}`}
      >
        <MessageSquare className="w-6 h-6 fill-current" />
      </a>
    </aside>
  );
}
