import type { PropsWithChildren } from 'react';
import { cn } from '../../lib/cn';

type CardProps = PropsWithChildren<{
  className?: string;
  hover?: boolean;
}>;

export function Card({ className, children, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[28px] border border-white/70 bg-white/90 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-sky-200/80 hover:shadow-[0_18px_45px_rgba(56,189,248,0.12)]',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />
      {children}
    </div>
  );
}
