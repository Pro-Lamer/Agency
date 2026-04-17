import { motion } from 'framer-motion';
import { ctaContent } from '../../content/site';
import { heroContent, heroMetrics } from '../../content/hero';
import { cn } from '../../lib/cn';
import { HeroMockupPremium } from './HeroMockupPremium';
import { CTAButton } from '../ui/CTAButton';
import { SectionLabel } from '../ui/SectionLabel';

type PremiumHeroProps = {
  onDiscussCTA: () => void;
  onPrimaryCTA: () => void;
};

export function PremiumHero({ onDiscussCTA, onPrimaryCTA }: PremiumHeroProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
      <div>
        <SectionLabel>{heroContent.eyebrow}</SectionLabel>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-5 max-w-4xl text-[2.45rem] font-semibold leading-[0.98] tracking-[-0.04em] text-slate-950 sm:text-[3.6rem] md:text-[4.5rem] lg:text-[5rem]"
        >
          {heroContent.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-5 max-w-2xl text-[16px] leading-7 text-slate-600 sm:text-[17px] sm:leading-8 md:text-xl"
        >
          {heroContent.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-7 grid gap-3 sm:flex sm:flex-wrap"
        >
          <CTAButton onClick={onPrimaryCTA} primary className="w-full sm:w-auto">
            {ctaContent.sampleReport}
          </CTAButton>
          <CTAButton onClick={onDiscussCTA} className="w-full sm:w-auto">
            {ctaContent.discussTask}
          </CTAButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-8 grid gap-3 sm:grid-cols-3"
        >
          {heroMetrics.map((item, index) => (
            <div
              key={item.label}
              className={cn(
                'rounded-[24px] border px-4 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]',
                index === 0 && 'border-sky-100 bg-sky-50/75',
                index === 1 && 'border-violet-100 bg-violet-50/65',
                index === 2 && 'border-cyan-100 bg-cyan-50/70',
              )}
            >
              <div className="text-[11px] uppercase tracking-[0.14em] text-slate-400">{item.label}</div>
              <div className="mt-2 text-xl font-semibold text-slate-950 sm:text-2xl">{item.value}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <HeroMockupPremium />
    </div>
  );
}
