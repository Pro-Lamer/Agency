import { servicesContent, servicesPageContent } from '../content/services';
import { ctaContent } from '../content/site';
import { getIcon } from '../lib/icons';
import { cn } from '../lib/cn';
import { PageShell } from '../components/layout/PageShell';
import { Card } from '../components/ui/Card';
import { CTAButton } from '../components/ui/CTAButton';

type ServicesPageProps = {
  onDiscussCTA: () => void;
  onPrimaryCTA: () => void;
};

export function ServicesPage({ onDiscussCTA, onPrimaryCTA }: ServicesPageProps) {
  return (
    <PageShell
      wide
      eyebrow={servicesPageContent.eyebrow}
      title={servicesPageContent.title}
      description={servicesPageContent.description}
      actions={
        <>
          <CTAButton primary onClick={onPrimaryCTA}>
            {ctaContent.sampleReport}
          </CTAButton>
          <CTAButton onClick={onDiscussCTA}>{ctaContent.discussTask}</CTAButton>
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {servicesContent.map((service, index) => {
          const Icon = getIcon(service.icon);

          return (
            <Card key={service.title} className="p-6 md:p-7">
              <div>
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-2xl ring-1',
                    index % 2 === 0
                      ? 'bg-gradient-to-br from-sky-50 to-cyan-50 ring-sky-100'
                      : 'bg-gradient-to-br from-violet-50 to-sky-50 ring-violet-100',
                  )}
                >
                  <Icon className="h-5 w-5 text-slate-950" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{service.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">{service.text}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.points.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-sky-100 bg-sky-50/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-300 hover:bg-sky-100"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
