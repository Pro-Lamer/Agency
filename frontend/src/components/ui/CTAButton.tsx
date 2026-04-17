import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn';

type CTAButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    primary?: boolean;
  }
>;

export function CTAButton({
  children,
  className,
  primary = false,
  type = 'button',
  ...props
}: CTAButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]',
        primary
          ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-sky-900 text-white shadow-[0_14px_35px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(14,165,233,0.24)]'
          : 'border border-slate-200 bg-white/95 text-slate-900 shadow-[0_10px_25px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50/70 hover:shadow-[0_16px_35px_rgba(56,189,248,0.12)]',
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}
