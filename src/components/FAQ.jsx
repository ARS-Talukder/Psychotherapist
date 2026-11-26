import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, BUSINESS_INFO } from '../data/content.js';

export default function FAQ() {
  const [openIndices, setOpenIndices] = useState([0]); // Open first item by default

  const toggleIndex = (index) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center space-y-4 mb-14">
          <span className="text-xs tracking-wider uppercase font-semibold text-[#657563] dark:text-[#A3B19A]">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#51483F] dark:text-[#EFEAE2] leading-tight text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-[#51483F]/80 dark:text-[#EFEAE2]/80 leading-relaxed font-light">
            Clear information to help you understand what online psychotherapy involves before you decide to reach out.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={idx}
                className="bg-[#F7F3EC] dark:bg-[#24211D] rounded-2xl border border-[#E8E2D7] dark:border-[#35302A] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-[#E8E2D7]/30 dark:hover:bg-[#2D2924] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-[#51483F] dark:text-[#EFEAE2]">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-[#657563] dark:bg-[#8FA286] text-white dark:text-[#161513]'
                        : 'bg-[#E8E2D7] dark:bg-[#322D27] text-[#51483F] dark:text-[#EFEAE2]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#51483F]/85 dark:text-[#EFEAE2]/85 leading-relaxed font-light border-t border-[#E8E2D7]/40 dark:border-[#35302A]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Help Prompt */}
        <div className="mt-12 p-6 rounded-2xl bg-[#E8E2D7]/40 dark:bg-[#23201C] border border-[#E8E2D7] dark:border-[#35302A] text-center space-y-2">
          <p className="text-sm text-[#51483F] dark:text-[#EFEAE2] font-medium">
            Have a question that is not covered here?
          </p>
          <p className="text-xs text-[#51483F]/75 dark:text-[#C5BEB3]">
            You are always welcome to email{' '}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="text-[#657563] dark:text-[#A3B19A] underline font-medium hover:text-[#536251] dark:hover:text-[#B9C6B1]"
            >
              {BUSINESS_INFO.email}
            </a>{' '}
            or write directly via{' '}
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#657563] dark:text-[#A3B19A] underline font-medium hover:text-[#536251] dark:hover:text-[#B9C6B1]"
            >
              WhatsApp ({BUSINESS_INFO.phoneDisplay})
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
