import { iulFaqs } from "@/content/iul";

export type Faq = {
  question: string;
  answer: string;
  /** Optional link shown after the answer. */
  link?: { href: string; label: string };
};

export const faqs: Faq[] = [
  {
    question: "What does a consultation cost?",
    answer:
      "There is no fee for a consultation. We talk through your situation and the options that may be available, and there is no obligation to apply for or purchase anything.",
    link: { href: "/schedule", label: "Schedule a consultation" },
  },
  {
    question: "What information should I have ready?",
    answer:
      "It helps to have a general sense of your goals, who you want to protect, any existing life insurance (including coverage through work), and rough figures for things like your mortgage, other debts, and monthly budget. Please don't send sensitive details such as Social Security numbers, bank information, or medical records through this website or by email.",
  },
  {
    question: "Can you help compare different types of coverage?",
    answer:
      "Yes. I can explain how term, permanent, and final expense coverage generally differ, and walk through how each may line up with your goals. Availability, pricing, and features depend on the insurance company and on underwriting.",
  },
  {
    question: "How much life insurance do I need?",
    answer:
      "It depends on what you want the coverage to do: replace income for a number of years, pay off a mortgage or other debts, cover final expenses, or leave something for the people you love. We look at those needs together, along with your budget, before talking about any specific policy.",
  },
  {
    question: "Is the life insurance through my job enough?",
    answer:
      "Workplace coverage can be a helpful start, but it is often a set amount or a multiple of your salary, and it may end or change if you leave the job. It's worth comparing what you have with what your family would actually need.",
  },
  {
    question: "What is final expense insurance?",
    answer:
      "Final expense insurance is generally a smaller permanent life insurance policy intended to help family members pay for funeral costs and other expenses at the end of life. Benefit amounts and eligibility vary by carrier.",
  },
  {
    question: "What is mortgage protection?",
    answer:
      "Mortgage protection usually refers to life insurance planned around your home loan. If you pass away, the benefit is paid to your beneficiaries, who can use it toward the mortgage or other needs. It is separate from any insurance your lender may require.",
  },
  {
    question: "What are living benefits?",
    answer:
      "Living benefits are features or riders on some life insurance policies that may allow access to part of the death benefit while you are alive if you experience a qualifying chronic, critical, or terminal illness. Whether they are available, and how they work, depends on the specific policy.",
  },
  {
    question: "How can I verify your license?",
    answer:
      "Insurance licenses are issued and regulated by each state. My licensing credentials can be independently verified through the National Insurance Producer Registry (NIPR) using my National Producer Number. My Credentials page has the number and a direct link to NIPR.",
    link: { href: "/credentials", label: "Go to my Credentials page" },
  },
  {
    question: "How do I schedule a follow-up?",
    answer:
      "Pick a new time on my Schedule page, call me at (928) 581-1704, or reply to any email from me at izaak@izaakvarela.com.",
    link: { href: "/schedule", label: "Schedule a follow-up" },
  },
];

const byQuestion = (q: string) => [...faqs, ...iulFaqs].find((f) => f.question === q)!;

/** A short mix for the homepage: IUL, final expense and general life insurance questions. */
export const homeFaqs: Faq[] = [
  "What does a consultation cost?",
  "How much life insurance do I need?",
  "What is Indexed Universal Life insurance?",
  "Can an IUL policy lose cash value?",
  "What is final expense insurance?",
  "Is the life insurance through my job enough?",
  "How can I verify your license?",
].map(byQuestion);
