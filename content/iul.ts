import type { Faq } from "@/content/faqs";

/**
 * Indexed Universal Life (IUL) page content.
 *
 * Educational and balanced on purpose: no guaranteed growth or retirement income, no "tax-free"
 * claims, no hypothetical illustrations or product-specific caps/rates. Any specific numbers belong
 * in the insurance company's own illustration, not on this site.
 */

export const IUL_HEADLINE = "Protect your future. Build for what's next.";

export const IUL_INTRO =
  "Indexed Universal Life combines permanent life insurance protection with the potential to build cash value linked to the performance of a market index. Explore flexible coverage designed around your long-term goals.";

export const IUL_CTA = "Explore Your IUL Options";

/** The five potential features, in plain English. */
export const iulFeatures: { title: string; text: string }[] = [
  {
    title: "Permanent life insurance protection",
    text: "Coverage is designed to last your lifetime, as long as the policy is funded well enough to keep paying its charges.",
  },
  {
    title: "Tax-deferred cash value growth potential",
    text: "Interest credited to the cash value generally isn't taxed while it stays inside the policy, under current federal tax law.",
  },
  {
    title: "Index-linked interest crediting",
    text: "Interest is based on the movement of a market index, within limits set by the insurance company. Your money is not invested in the market.",
  },
  {
    title: "Flexible premium payments",
    text: "You can adjust how much and when you pay, within the policy's requirements. Paying less can affect how long coverage lasts.",
  },
  {
    title: "Potential access to cash value",
    text: "You may be able to borrow against or withdraw from the cash value. Doing so reduces the cash value and death benefit and can have tax consequences.",
  },
];

/** The terms that decide how indexed interest is credited. */
export const iulTerms: { term: string; text: string }[] = [
  {
    term: "Cap",
    text: "The most interest the policy can credit for a period, even if the index rises more.",
  },
  {
    term: "Participation rate",
    text: "The share of the index's gain used to figure your credit, before any cap applies.",
  },
  {
    term: "Floor",
    text: "The least the index strategy can credit, often 0%. A down year credits nothing instead of a loss, but policy charges are still deducted.",
  },
];

/** What to weigh before choosing IUL. */
export const iulConsiderations: string[] = [
  "IUL is a life insurance product, not a direct investment in the stock market or in any index.",
  "Caps and participation rates are set by the insurance company and can change, within the limits in your contract.",
  "Cost of insurance, fees and other policy charges are deducted regardless of index performance. A 0% floor does not prevent these charges from reducing your cash value.",
  "If a policy isn't funded enough to cover its charges, it can lapse, ending your coverage.",
  "Many policies have surrender charges in the early years, so ending a policy early can return less than you paid in.",
  "Policy loans and withdrawals reduce the cash value and death benefit. They can create taxes, especially if the policy lapses or is surrendered with a loan outstanding, or if it becomes a modified endowment contract (MEC).",
  "Any figures for a specific policy come from the insurance company's illustration, which shows both guaranteed and non-guaranteed values. Non-guaranteed values are not promises.",
  "IUL isn't right for everyone. For many people, term or whole life may fit better.",
];

export const iulFaqs: Faq[] = [
  {
    question: "What is Indexed Universal Life insurance?",
    answer:
      "IUL is a type of permanent life insurance. Part of each premium pays for the insurance and policy charges; the rest goes to the policy's cash value, which can earn interest based on the performance of a market index. You don't own shares or invest directly in the market, and the interest you can earn is limited by caps and participation rates set by the insurance company.",
  },
  {
    question: "How is IUL different from term and whole life insurance?",
    answer:
      "Term life covers a set number of years, usually has no cash value and often costs the least for the amount of coverage. Whole life is permanent coverage, generally with set premiums and cash value that builds according to the policy's terms. IUL is also permanent, but with flexible premiums and cash value interest linked to an index, which adds potential along with more moving parts to monitor over time.",
  },
  {
    question: "Can an IUL policy lose cash value?",
    answer:
      "Yes. A floor (often 0%) means a down year for the index won't credit negative interest, but policy charges are still deducted, so cash value can go down. Underfunding, loans, withdrawals, early surrender charges and lower caps can also reduce value, and a policy can lapse if its cash value can't cover the charges.",
  },
  {
    question: "Are IUL policy loans tax-free?",
    answer:
      "Not automatically. Loans and withdrawals may be available, and in some cases they may not be taxed under current tax law, but that depends on how the policy is structured and kept in force. A loan outstanding when a policy lapses or is surrendered can create taxable income. I don't give tax advice, so please review your situation with a tax professional.",
  },
  {
    question: "How do I know if IUL is right for me?",
    answer:
      "IUL may be worth discussing if you have a long-term need for life insurance, can fund a policy consistently for many years, and want flexibility. If your main goal is the most coverage for the lowest cost over a set period, term may fit better. We'll go over your goals, budget and timeline together, and you'll see the insurance company's illustration, including guaranteed values, before you decide anything.",
  },
];

export const IUL_DISCLOSURE =
  "This page is general educational information, not tax, legal, or investment advice. Indexed universal life insurance is a life insurance product, not a direct investment in the stock market or any index. Product features, availability, caps, participation rates, charges, and riders vary by insurance company, product, and state, and coverage is subject to underwriting. Guarantees are based on the claims-paying ability of the issuing insurance company. The insurance company's illustration and contract govern any specific policy.";
