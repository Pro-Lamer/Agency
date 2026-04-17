import type { PropsWithChildren } from 'react';
import { Sparkles } from 'lucide-react';

export function SectionLabel({ children }: PropsWithChildren) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-[0_8px_30px_rgba(56,189,248,0.08)] backdrop-blur">
      <Sparkles className="h-3.5 w-3.5 text-sky-600" />
      {children}
    </div>
  );
}
