import { cn } from '../../lib/cn';

type CaseMediaMockProps = {
  expanded?: boolean;
};

export function CaseMediaMock({ expanded = false }: CaseMediaMockProps) {
  const bars = [82, 61, 74];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[24px] border border-slate-200 bg-[linear-gradient(180deg,#f8fafc_0%,#eef5ff_100%)]',
        expanded ? 'aspect-[16/7] sm:aspect-[16/6]' : 'aspect-[16/10]',
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_30%)]" />
      <div className="absolute inset-0 grid gap-3 p-4 sm:p-5 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[20px] border border-white/80 bg-white/85 p-4 backdrop-blur-sm">
          <div className="text-[11px] uppercase tracking-[0.14em] text-slate-400">рынок и сигналы</div>
          <div className="mt-3 space-y-3">
            {bars.map((value, index) => (
              <div key={value + index}>
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-500">
                  <span>сигнал {index + 1}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-violet-500" style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-[20px] border border-white/80 bg-white/85 p-4 backdrop-blur-sm">
            <div className="text-[11px] uppercase tracking-[0.14em] text-slate-400">сегменты</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['рост', 'сравнение', 'барьеры'].map((item) => (
                <span key={item} className="rounded-full border border-sky-100 bg-sky-50/80 px-2.5 py-1 text-[11px] text-slate-700">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-white/80 bg-white/85 p-4 backdrop-blur-sm">
            <div className="text-[11px] uppercase tracking-[0.14em] text-slate-400">фокус</div>
            <div className="mt-3 grid gap-2 text-[11px] text-slate-600">
              <div className="rounded-2xl border border-violet-100 bg-violet-50/70 px-3 py-2">позиционирование</div>
              <div className="rounded-2xl border border-sky-100 bg-sky-50/75 px-3 py-2">точки роста</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
