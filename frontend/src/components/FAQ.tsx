import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Who can join?',
      answer: 'This workshop is specifically designed for children aged 8 to 14. No programming or physics background is required! We start from absolute scratch and build up foundational logic step-by-step.',
    },
    {
      question: 'Do children need prior experience?',
      answer: 'Not at all! The curriculum begins with basic robotics and AI building blocks that use visual, block-based, and simple syntax concepts. Our mentors guide students through every click and connection.',
    },
    {
      question: 'Will recordings be available?',
      answer: 'Yes! All live sessions are recorded and made available on the student dashboard within 2 hours of completion. Students also get lifetime access to resources, slide decks, and code blocks.',
    },
    {
      question: 'What hardware/software is required?',
      answer: 'Only a laptop or desktop computer (Windows, macOS, or Linux) with a working internet connection and web browser. All robotic kits and coding simulations are run through cloud platforms—no expensive hardware needed!',
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAccordion(index);
    }
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-accent-light mb-4">
            Got Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-lg">
            Find answers to common questions about workshop scheduling, requirements, and logistics.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div
                key={index}
                className="glass-card overflow-hidden hover:border-slate-700/60 transition-colors"
              >
                <button
                  id={headerId}
                  onClick={() => toggleAccordion(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-white hover:text-primary-light focus-ring rounded-none transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="flex items-center gap-3 text-base sm:text-lg">
                    <HelpCircle className="w-5 h-5 text-accent-light flex-shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary-light' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-slate-350 text-sm sm:text-base leading-relaxed border-t border-slate-900">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
