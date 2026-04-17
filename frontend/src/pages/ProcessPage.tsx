import { ctaContent, processPageContent, processSteps } from '../content/site';
import { PageShell } from '../components/layout/PageShell';
import { CTAButton } from '../components/ui/CTAButton';

type ProcessPageProps = {
  onPrimaryCTA: () => void;
};

export function ProcessPage({ onPrimaryCTA }: ProcessPageProps) {
  return (
    <PageShell
      wide
      eyebrow={processPageContent.eyebrow}
      title={processPageContent.title}
      description={processPageContent.description}
      actions={
        <CTAButton primary onClick={onPrimaryCTA}>
          {ctaContent.sampleReport}
        </CTAButton>
      }
    >
      <div className="grid gap-4">
        {processSteps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-[24px] border border-slate-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_18px_40px_rgba(56,189,248,0.12)] md:p-6"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 to-sky-800 text-sm font-semibold text-white shadow-lg">
                0{index + 1}
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-950">{step.title}</div>
                <div className="mt-2 text-sm leading-7 text-slate-600">{step.text}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
