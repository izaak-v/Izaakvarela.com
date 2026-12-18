import Link from "next/link";
import { profile } from "@/content/profile";
import {
  IUL_CTA,
  IUL_DISCLOSURE,
  IUL_HEADLINE,
  IUL_INTRO,
  iulConsiderations,
  iulFaqs,
  iulFeatures,
  iulTerms,
} from "@/content/iul";
import { processSteps } from "@/content/process";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { faqPageJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Indexed Universal Life (IUL) Insurance",
  description:
    "How indexed universal life (IUL) works, in plain English: permanent protection, index-linked cash value potential, caps, floors, policy charges, loans and what to weigh before you decide.",
  path: "/indexed-universal-life",
});

export default function IulPage() {
  const { phone } = profile;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(iulFaqs)) }}
      />
      <section className="page-hero" aria-labelledby="iul-title">
        <div className="container narrow-head">
          <p className="eyebrow eyebrow-light">Indexed Universal Life (IUL)</p>
          <h1 id="iul-title">{IUL_HEADLINE}</h1>
          <p className="hero-lede">{IUL_INTRO}</p>
          <div className="hero-actions">
            <a className="btn btn-amber btn-lg" href="#request">
              {IUL_CTA}
            </a>
            <Link className="btn btn-outline-light btn-lg" href="/schedule">
              <Icon name="calendar" size={18} /> Schedule a Call
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="iul-features-title">
        <div className="container iul-grid">
          <div>
            <p className="eyebrow eyebrow-dark">How IUL works</p>
            <h2 id="iul-features-title">IUL in plain English</h2>
            <p className="lead">
              An IUL policy has a death benefit for the people you choose and a cash value account
              that can earn interest. Here are the potential features, and the conditions attached
              to each.
            </p>
            <ul className="expect-list">
              {iulFeatures.map((f) => (
                <li key={f.title}>
                  <Icon name="check" size={18} />
                  <span>
                    <strong>{f.title}.</strong> {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="iul-terms" aria-labelledby="iul-terms-title">
            <h3 id="iul-terms-title">How indexed interest is credited</h3>
            <p>
              Your cash value is not invested in the stock market. The insurance company credits
              interest based on how an index performs, using three limits:
            </p>
            <dl>
              {iulTerms.map((t) => (
                <div key={t.term}>
                  <dt>{t.term}</dt>
                  <dd>{t.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-mist" aria-labelledby="iul-know-title">
        <div className="container narrow-head iul-know">
          <p className="eyebrow eyebrow-dark">Before you decide</p>
          <h2 id="iul-know-title">Important things to know</h2>
          <ul className="iul-know-list">
            {iulConsiderations.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="iul-faq-title">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow eyebrow-dark">IUL FAQ</p>
            <h2 id="iul-faq-title">Common IUL questions</h2>
            <p className="section-intro">
              Short, balanced answers. How a specific policy works depends on its contract and the
              insurance company&rsquo;s illustration.
            </p>
          </div>
          <Faq items={iulFaqs} />
        </div>
      </section>

      <section id="request" className="section request" aria-labelledby="request-title">
        <div className="container request-grid">
          <div className="request-copy">
            <p className="eyebrow eyebrow-dark">{IUL_CTA}</p>
            <h2 id="request-title">See whether IUL fits your goals</h2>
            <p className="lead">
              Share a few details and I&rsquo;ll follow up personally to talk through IUL and other
              options. There&rsquo;s no cost and no obligation.
            </p>
            <ol className="steps">
              {processSteps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="form-card">
            <QuoteForm
              email={profile.email}
              phone={phone}
              defaultInterest="Indexed Universal Life (IUL)"
            />
          </div>
        </div>
        <p className="container fine-print iul-disclosure">{IUL_DISCLOSURE}</p>
      </section>
    </>
  );
}
