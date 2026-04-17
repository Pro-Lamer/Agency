import type { PropsWithChildren, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { SectionLabel } from '../ui/SectionLabel';

type PageShellProps = PropsWithChildren<{
  eyebrow?: string;
  title?: string;
  description?: string;
  actions?: ReactNode;
  wide?: boolean;
}>;

export function PageShell({
  eyebrow,
  title,
  description,
  actions,
  children,
  wide = false,
}: PageShellProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div className={cn('mx-auto', wide ? 'max-w-7xl' : 'max-w-6xl')}>
        {(eyebrow || title || description || actions) && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.03 }}
            className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              {eyebrow ? <SectionLabel>{eyebrow}</SectionLabel> : null}
              {title ? (
                <h1 className="mt-4 text-[2rem] font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-[2.5rem] md:text-[3rem]">
                  {title}
                </h1>
              ) : null}
              {description ? (
                <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 md:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? <div className="flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
          </motion.div>
        )}
        {children}
      </div>
    </motion.section>
  );
}
