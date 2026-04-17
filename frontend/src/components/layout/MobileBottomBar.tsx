import { House } from 'lucide-react';
import { ctaContent } from '../../content/site';
import { CTAButton } from '../ui/CTAButton';

type MobileBottomBarProps = {
  onPrimaryCTA: () => void;
  onGoHome: () => void;
};

export function MobileBottomBar({ onPrimaryCTA, onGoHome }: MobileBottomBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/92 p-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-7xl gap-3">
        <CTAButton onClick={onPrimaryCTA} primary className="min-w-0 flex-1 px-4 py-3 text-sm">
          {ctaContent.sampleReport}
        </CTAButton>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-[0_10px_25px_rgba(15,23,42,0.08)] transition-all duration-300 active:scale-[0.98]"
          aria-label="На главную"
        >
          <House className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
