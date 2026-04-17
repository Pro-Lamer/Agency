import { useState } from 'react';
import { faqContent, faqPageContent } from '../content/faq';
import { PageShell } from '../components/layout/PageShell';
import { FAQItem } from '../components/sections/FAQItem';

export function FAQPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PageShell eyebrow={faqPageContent.eyebrow} title={faqPageContent.title} description={faqPageContent.description}>
      <div className="space-y-4">
        {faqContent.map((item, index) => (
          <FAQItem
            key={item.q}
            item={item}
            index={index}
            openIndex={openFaq}
            setOpenIndex={setOpenFaq}
          />
        ))}
      </div>
    </PageShell>
  );
}
