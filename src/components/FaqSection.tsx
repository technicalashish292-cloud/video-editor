import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="questions" className="relative z-10 px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
            Questions
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-4xl [text-wrap:balance]">
            Common questions before we start
          </h2>
        </div>

        <div className="mt-10 divide-y divide-stone-300/80 overflow-hidden rounded-2xl border border-stone-300/80 bg-white/85 dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#0e0f14]/90">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-stone-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500 dark:hover:bg-white/[0.03] cursor-pointer"
                >
                  <span className="font-editorial text-lg font-semibold text-stone-950 dark:text-[#f7f5f0]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-600 transition-transform duration-200 dark:text-amber-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pt-0 pb-5 text-sm leading-relaxed text-stone-600 dark:text-stone-400"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
