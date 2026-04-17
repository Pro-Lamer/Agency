import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { heroContent, heroOutcomes, heroSegments, heroSignals } from '../../content/hero';
import { cn } from '../../lib/cn';
import { Card } from '../ui/Card';

export function HeroMockupPremium() {
  return (
    <div className="relative mx-auto w-full max-w-[660px]">
      <motion.div
        animate={{ y: [0, -10, 0], x: [0, 3, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-4 top-10 hidden h-40 w-40 rounded-full bg-sky-200/60 blur-3xl md:block"
      />
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -5, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-6 bottom-12 hidden h-48 w-48 rounded-full bg-violet-200/50 blur-3xl md:block"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        className="relative"
      >
        <Card className="overflow-visible p-3 sm:p-4 md:p-5">
          <div className="rounded-[30px] border border-sky-100 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_56%,#fdfcff_100%)] p-4 sm:p-5 md:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">кейс · fintech-стартап</div>
                <div className="mt-2 max-w-xl text-xl font-semibold leading-tight text-slate-950 sm:text-2xl">
                  {heroContent.caseTitle}
                </div>
              </div>
              <div className="rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-sky-700">
                {heroContent.caseTag}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
              <motion.div
                animate={{ y: [0, -4, 0], rotateX: [0, 1.2, 0] }}
                transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-[26px] border border-slate-100 bg-white p-4 shadow-[0_18px_45px_rgba(56,189,248,0.08)]"
              >
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-950">
                  <BarChart3 className="h-4 w-4 text-sky-600" />
                  Приоритет каналов запуска
                </div>
                <div className="space-y-3">
                  {heroSignals.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.18 + index * 0.08 }}
                    >
                      <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
                        <span>{item.name}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 0.7, delay: 0.24 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          className="h-2.5 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-violet-500"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <div className="space-y-4">
                <motion.div
                  animate={{ y: [0, 6, 0], x: [0, 2, 0] }}
                  transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-[24px] border border-slate-100 bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="mb-2 text-sm font-semibold text-slate-950">Приоритетные сегменты</div>
                  <div className="flex flex-wrap gap-2">
                    {heroSegments.map((item) => (
                      <span key={item} className="rounded-full border border-sky-100 bg-sky-50/80 px-3 py-1 text-xs text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -4, 0], x: [0, -2, 0] }}
                  transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-[24px] border border-slate-100 bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="mb-3 text-sm font-semibold text-slate-950">Что изменили на выходе</div>
                  <div className="grid gap-2 text-xs text-slate-600">
                    {heroOutcomes.map((item, index) => (
                      <div
                        key={item}
                        className={cn(
                          'rounded-2xl border px-3 py-2',
                          index === 0 && 'border-violet-100 bg-violet-50/60',
                          index === 1 && 'border-sky-100 bg-sky-50/70',
                          index === 2 && 'border-cyan-100 bg-cyan-50/70',
                        )}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
