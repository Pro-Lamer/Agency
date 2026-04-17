import { casesPageContent } from '../content/cases';
import { ctaContent } from '../content/site';
import { CasesAccordion } from '../components/cases/CasesAccordion';
import { PageShell } from '../components/layout/PageShell';
import { CTAButton } from '../components/ui/CTAButton';

type CasesPageProps = {
  onDiscussCTA: () => void;
};

export function CasesPage({ onDiscussCTA }: CasesPageProps) {
  return (
    <PageShell
      wide
      eyebrow={casesPageContent.eyebrow}
      title={casesPageContent.title}
      description={casesPageContent.description}
      actions={
        <CTAButton primary onClick={onDiscussCTA}>
          {ctaContent.discussTask}
        </CTAButton>
      }
    >
      <CasesAccordion />
    </PageShell>
  );
}
