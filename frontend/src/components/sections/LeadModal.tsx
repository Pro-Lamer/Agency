import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { contactModes } from '../../content/contacts';
import { Card } from '../ui/Card';
import { LeadForm } from '../ui/LeadForm';

type LeadModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function LeadModal({ isOpen, onClose }: LeadModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const mode = contactModes.sample_report;

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            aria-label="Закрыть окно"
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl"
          >
            <Card className="overflow-hidden p-5 sm:p-7 md:p-8" hover={false}>
              <div className="absolute right-5 top-5 z-10">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-sky-200 hover:text-slate-950"
                  aria-label="Закрыть окно"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                {mode.label}
              </div>
              <h2 className="mt-5 pr-12 text-[1.85rem] font-semibold leading-[1.04] tracking-tight text-slate-950 sm:text-[2.2rem]">
                {mode.title}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
                Оставьте рабочий контакт и пару слов о задаче. Мы покажем релевантный фрагмент исследования, чтобы было проще оценить уровень и формат работы.
              </p>

              <LeadForm
                type={mode.type}
                helperText={mode.helperText}
                submitLabel={mode.submitLabel}
                variant="modal"
              />
            </Card>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
