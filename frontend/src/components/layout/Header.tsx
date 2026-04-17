import { Menu } from 'lucide-react';
import { brandContent, ctaContent, navItems } from '../../content/site';
import { cn } from '../../lib/cn';
import type { PageKey } from '../../types/content';
import { CTAButton } from '../ui/CTAButton';

type HeaderProps = {
  currentPage: PageKey;
  onOpenMenu: () => void;
  onPrimaryCTA: () => void;
  setCurrentPage: (page: PageKey) => void;
};

export function Header({
  currentPage,
  onOpenMenu,
  onPrimaryCTA,
  setCurrentPage,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/80 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button type="button" onClick={() => setCurrentPage('home')} className="flex min-w-0 items-center gap-3 text-left">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 to-sky-800 text-sm font-bold text-white shadow-[0_10px_25px_rgba(15,23,42,0.18)]">
            {brandContent.shortName}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold tracking-tight text-slate-950">{brandContent.name}</div>
            <div className="truncate text-xs text-slate-500">{brandContent.tagline}</div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 p-1 lg:flex">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.key}
              onClick={() => setCurrentPage(item.key)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                currentPage === item.key
                  ? 'bg-gradient-to-r from-sky-50 to-violet-50 text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <CTAButton primary onClick={onPrimaryCTA}>
            {ctaContent.sampleReport}
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={onOpenMenu}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 shadow-[0_8px_20px_rgba(15,23,42,0.06)] lg:hidden"
          aria-label="Открыть меню"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
