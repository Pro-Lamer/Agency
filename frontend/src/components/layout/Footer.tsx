import { brandContent, footerNavigation } from '../../content/site';
import { getIcon } from '../../lib/icons';
import type { PageKey } from '../../types/content';

type FooterProps = {
  setCurrentPage: (page: PageKey) => void;
};

export function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="border-t border-white/80 bg-white/70 px-4 py-8 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 to-sky-800 text-sm font-bold text-white shadow-[0_10px_25px_rgba(15,23,42,0.18)]">
            {brandContent.shortName}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950">{brandContent.name}</div>
            <div className="text-xs text-slate-500">{brandContent.footerTagline}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {footerNavigation.map((item) => {
            const Icon = getIcon(item.icon);

            return (
              <button
                type="button"
                key={item.key}
                onClick={() => setCurrentPage(item.key)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:border-sky-200 hover:text-slate-950"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
