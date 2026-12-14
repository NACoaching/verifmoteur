import type { FaqItem } from "@/types";

interface FaqSectionProps {
  title?: string;
  items: FaqItem[];
  withJsonLd?: boolean;
}

export function FaqSection({
  title = "Questions fréquentes",
  items,
  withJsonLd = true,
}: FaqSectionProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="mt-12 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
      {withJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <h2 className="font-display text-xl font-bold text-zinc-900 sm:text-2xl">{title}</h2>
      <div className="mt-5 divide-y divide-zinc-200">
        {items.map((item) => (
          <details key={item.question} className="group py-4 first:pt-0 last:pb-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-900">
              <span>{item.question}</span>
              <span className="text-lg font-normal text-amber-600 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
