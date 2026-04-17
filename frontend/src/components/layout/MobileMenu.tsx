import { X } from 'lucide-react';
import { brandContent, ctaContent, navItems } from '../../content/site';
import { cn } from '../../lib/cn';
import type { PageKey } from '../../types/content';
import { CTAButton } from '../ui/CTAButton';

type MobileMenuProps = {
  open: boolean;
  currentPage: PageKey;
  onClose: () => void;
  onPrimaryCTA: () => void;
  setCurrentPage: (page: PageKey) => void;
};

export function MobileMenu({
  open,
  currentPage,
  onClose,
  onPrimaryCTA,
  setCurrentPage,
}: MobileMenuProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-md lg:hidden" onClick={onClose}>
      <div
        className="absolute right-4 top-4 w-[calc(100%-2rem)] max-w-sm rounded-[28px] border border-white/70 bg-white/95 p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 to-sky-800 text-sm font-bold text-white shadow-lg">
              {brandContent.shortName}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-950">{brandContent.name}</div>
              <div className="text-xs text-slate-500">{brandContent.tagline}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white"
            aria-label="Закрыть меню"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.key}
              onClick={() => {
                setCurrentPage(item.key);
                onClose();
              }}
              className={cn(
                'rounded-2xl px-4 py-3 text-left text-sm font-medium transition',
                currentPage === item.key
                  ? 'bg-gradient-to-r from-sky-50 to-violet-50 text-slate-950'
                  : 'text-slate-700 hover:bg-sky-50 hover:text-slate-950',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <CTAButton
          primary
          className="mt-5 w-full"
          onClick={() => {
            onPrimaryCTA();
            onClose();
          }}
        >
          {ctaContent.sampleReport}
        </CTAButton>
      </div>
    </div>
  );
}
