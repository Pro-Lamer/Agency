import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { casesContent } from '../../content/cases';
import { useResponsiveCaseColumns } from '../../hooks/useResponsiveCaseColumns';
import { pageTransition } from '../../lib/motion';
import { CaseMediaMock } from './CaseMediaMock';

export function CasesAccordion() {
  const [openCase, setOpenCase] = useState(0);
  const openCardRef = useRef<HTMLElement | null>(null);
  const columns = useResponsiveCaseColumns();

  useEffect(() => {
    if (openCase < 0) {
      return undefined;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      if (openCardRef.current && target && !openCardRef.current.contains(target)) {
        setOpenCase(-1);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [openCase]);

  const openItem = openCase >= 0 ? casesContent[openCase] : null;
  const closedItems = casesContent.filter((_, index) => index !== openCase);

  return (
    <div className="space-y-6">
      <AnimatePresence initial={false} mode="wait">
        {openItem ? (
          <motion.article
            key={`open-${openCase}`}
            ref={openCardRef}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[30px] border-[1.5px] border-slate-950 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
          >
            <div className="p-4 sm:p-5 md:p-6">
              <CaseMediaMock expanded />

              <div className="mt-5">
                <h3 className="max-w-5xl text-[2rem] font-black uppercase leading-[0.92] tracking-[-0.05em] text-slate-950 sm:text-[2.6rem] lg:text-[3rem]">
                  {openItem.title}
                </h3>
              </div>

              <div className="mt-6 h-px bg-slate-950/85" />
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <motion.div
                  layout
                  transition={pageTransition}
                  className="rounded-[24px] border-[1.5px] border-slate-950 bg-white p-5 shadow-[0_10px_0_rgba(15,23,42,0.06)]"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Подход</div>
                  <div className="mt-3 text-base font-semibold leading-7 text-slate-950">{openItem.solution}</div>
                </motion.div>

                <motion.div
                  layout
                  transition={pageTransition}
                  className="rounded-[24px] bg-slate-950 p-5 text-white shadow-[0_18px_45px_rgba(15,23,42,0.22)]"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">Результат</div>
                  <div className="mt-3 text-base font-semibold leading-7 text-white">{openItem.result}</div>
                </motion.div>
              </div>
            </div>
          </motion.article>
        ) : null}
      </AnimatePresence>

      <motion.div
        layout
        transition={pageTransition}
        className="grid gap-6"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {closedItems.map((item) => {
          const absoluteIndex = casesContent.findIndex((caseItem) => caseItem.title === item.title);

          return (
            <motion.article key={item.title} layout transition={pageTransition}>
              <motion.button
                type="button"
                layout
                transition={pageTransition}
                onClick={() => setOpenCase(absoluteIndex)}
                className="w-full overflow-hidden rounded-[30px] border-[1.5px] border-slate-950 bg-white text-left shadow-[0_14px_35px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
              >
                <div className="p-4 sm:p-5 md:p-6">
                  <CaseMediaMock />
                  <div className="mt-5">
                    <h3 className="max-w-4xl text-[1.45rem] font-black uppercase leading-[0.96] tracking-[-0.05em] text-slate-950 sm:text-[1.8rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.preview}</p>
                  </div>
                </div>
              </motion.button>
            </motion.article>
          );
        })}
      </motion.div>
    </div>
  );
}
