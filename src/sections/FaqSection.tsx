import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/eventContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 bg-[#06060f] overflow-hidden border-t border-white/10"
    >
      <div className="container-editorial relative z-10 max-w-4xl">
        <div className="text-center mb-12 sm:mb-16">
          <span className="eyebrow-label justify-center">Chapter 10 — FAQ</span>
          <h2 className="mt-3 font-display font-extrabold text-[clamp(2rem,5vw,3.9rem)] leading-[0.98] text-white">
            Questions, <span className="text-prism">Reframed</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors overflow-hidden ${
                  isOpen
                    ? 'border-[#8b5cf6]/45 bg-white/[0.05]'
                    : 'border-white/10 bg-white/[0.025] hover:border-white/22'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-heading font-semibold text-base sm:text-lg text-white/95">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'border-white/40 bg-white text-[#04040a]'
                        : 'border-white/15 text-white/75'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-white/70 leading-relaxed">
                        {item.answer}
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
}
