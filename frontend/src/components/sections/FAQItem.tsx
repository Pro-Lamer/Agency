import { ChevronDown } from 'lucide-react';
import type { FAQItem as FAQItemType } from '../../types/content';
import { cn } from '../../lib/cn';
import { Card } from '../ui/Card';

type FAQItemProps = {
  item: FAQItemType;
  index: number;
  openIndex: number | null;
  setOpenIndex: (index: number | null) => void;
};

export function FAQItem({ item, index, openIndex, setOpenIndex }: FAQItemProps) {
  const isOpen = openIndex === index;

  return (
    <Card className="overflow-hidden" hover={false}>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
        onClick={() => setOpenIndex(isOpen ? null : index)}
      >
        <span className="text-base font-semibold text-slate-950 md:text-lg">{item.q}</span>
        <span
          className={cn(
            'rounded-full border border-slate-200 bg-slate-50 p-2 transition duration-300',
            isOpen && 'rotate-180 border-sky-200 bg-sky-50',
          )}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <div className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <div className="px-5 pb-6 text-sm leading-7 text-slate-600 md:px-6 md:text-[15px]">{item.a}</div>
        </div>
      </div>
    </Card>
  );
}
