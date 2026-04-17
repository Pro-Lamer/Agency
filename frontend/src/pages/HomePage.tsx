import { painPoints } from '../content/hero';
import { homeAboutContent, homeHighlights } from '../content/site';
import { getIcon } from '../lib/icons';
import { cn } from '../lib/cn';
import { PremiumHero } from '../components/hero/PremiumHero';
import { PageShell } from '../components/layout/PageShell';
import { Card } from '../components/ui/Card';
import { SectionLabel } from '../components/ui/SectionLabel';

type HomePageProps = {
  onDiscussCTA: () => void;
  onPrimaryCTA: () => void;
};

export function HomePage({ onDiscussCTA, onPrimaryCTA }: HomePageProps) {
  return (
    <PageShell wide>
      <PremiumHero onDiscussCTA={onDiscussCTA} onPrimaryCTA={onPrimaryCTA} />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {painPoints.map((item) => {
          const Icon = getIcon(item.icon);

          return (
            <Card key={item.title} className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-violet-50 ring-1 ring-sky-100/80">
                <Icon className="h-5 w-5 text-slate-950" />
              </div>
              <div className="mt-5 text-lg font-semibold text-slate-950">{item.title}</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="p-6 md:p-8">
          <SectionLabel>{homeAboutContent.label}</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            {homeAboutContent.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{homeAboutContent.description}</p>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {homeHighlights.map((item, index) => (
            <div
              key={item.title}
              className={cn(
                'rounded-[24px] border p-5 transition-all duration-300 hover:-translate-y-1',
                index % 2 === 0
                  ? 'border-sky-100 bg-sky-50/70 hover:shadow-[0_16px_35px_rgba(56,189,248,0.14)]'
                  : 'border-violet-100 bg-white hover:shadow-[0_16px_35px_rgba(168,85,247,0.1)]',
              )}
            >
              <div className="text-base font-semibold text-slate-950">{item.title}</div>
              <div className="mt-2 text-sm leading-7 text-slate-600">{item.text}</div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
