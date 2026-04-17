import { useRef, useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import {
  contactChannels,
  contactModes,
  contactsPageContent,
  discussCardContent,
} from '../content/contacts';
import type { LeadType } from '../types/api';
import { PageShell } from '../components/layout/PageShell';
import { Card } from '../components/ui/Card';
import { LeadForm } from '../components/ui/LeadForm';
import { SectionLabel } from '../components/ui/SectionLabel';

export function ContactsPage() {
  const [activeType, setActiveType] = useState<LeadType>('sample_report');
  const formCardRef = useRef<HTMLDivElement | null>(null);
  const mode = contactModes[activeType];

  const focusForm = (type: LeadType) => {
    setActiveType(type);
    formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <PageShell
      wide
      eyebrow={contactsPageContent.eyebrow}
      title={contactsPageContent.title}
      description={contactsPageContent.description}
    >
      <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div ref={formCardRef}>
          <Card className="p-5 md:p-8">
            <SectionLabel>{mode.label}</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{mode.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">{mode.description}</p>

            <LeadForm type={mode.type} helperText={mode.helperText} submitLabel={mode.submitLabel} />
          </Card>
        </div>

        <div className="grid gap-5">
          <Card className="p-5 md:p-8">
            <SectionLabel>Контакты</SectionLabel>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {contactChannels.map((channel) => (
                <div
                  key={channel.label}
                  className={
                    channel.tone === 'sky'
                      ? 'rounded-[24px] border border-sky-100 bg-sky-50/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(56,189,248,0.14)]'
                      : 'rounded-[24px] border border-violet-100 bg-violet-50/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(168,85,247,0.12)]'
                  }
                >
                  <div className="text-sm font-medium uppercase tracking-[0.12em] text-slate-400">{channel.label}</div>
                  <a href={channel.href} className="mt-2 block text-lg font-semibold text-slate-950">
                    {channel.value}
                  </a>
                  <div className="mt-2 text-sm leading-7 text-slate-600">{channel.description}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="overflow-hidden bg-[linear-gradient(135deg,#0f172a_0%,#111827_45%,#0c4a6e_100%)] p-6 text-white shadow-[0_18px_55px_rgba(15,23,42,0.24)] md:p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.2),transparent_26%)]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur">
                <MessageSquare className="h-3.5 w-3.5" />
                {discussCardContent.label}
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">{discussCardContent.title}</h2>
              <p className="mt-4 text-base leading-8 text-white/78">{discussCardContent.description}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => focusForm('discuss_task')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_35px_rgba(255,255,255,0.14)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  {discussCardContent.primaryAction}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => focusForm('sample_report')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12"
                >
                  {discussCardContent.secondaryAction}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
