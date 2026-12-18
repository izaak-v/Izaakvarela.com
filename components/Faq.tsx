import Link from "next/link";
import { faqs as allFaqs, type Faq as FaqItem } from "@/content/faqs";

export function Faq({ items = allFaqs }: { items?: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details key={f.question} className="faq-item">
          <summary>
            <span>{f.question}</span>
          </summary>
          <p>{f.answer}</p>
          {f.link ? (
            <p className="faq-link">
              <Link className="text-link" href={f.link.href}>
                {f.link.label} →
              </Link>
            </p>
          ) : null}
        </details>
      ))}
    </div>
  );
}
