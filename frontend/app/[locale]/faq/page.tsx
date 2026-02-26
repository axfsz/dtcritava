import { getDictionary, type Locale } from "../../../lib/i18n";

type FaqItem = {
  question: string;
  answer: string;
};

const fallbackFaqs: FaqItem[] = [
  {
    question: "How long until results?",
    answer: "Most customers feel improvements within 4-8 weeks of consistent use. Consistency is key to experiencing the full benefits of our clean formulation."
  },
  {
    question: "Is it safe for daily use?",
    answer: "Yes, the formulation is designed for everyday wellness routines. We use premium, clean ingredients without unnecessary fillers."
  },
  {
    question: "Do you ship internationally?",
    answer: "We currently focus on Malaysia and Singapore to ensure the fastest delivery and freshest product quality."
  }
];

export default async function FaqPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const faqs = (dict.faq as { items?: FaqItem[] }).items || fallbackFaqs;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
  return (
    <section className="container section" style={{ maxWidth: "860px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <h1 style={{ textAlign: "center", marginBottom: "48px" }}>{dict.faq.title}</h1>
      <div style={{ display: "grid", gap: "16px" }}>
        {faqs.map((item, index) => (
          <details key={index} className="card" style={{ padding: 0 }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", padding: "20px 24px", listStyle: "none" }}>
              <h3 style={{ margin: 0, paddingRight: "24px" }}>{item.question}</h3>
              <span style={{ fontSize: "22px" }}>+</span>
            </summary>
            <div style={{ padding: "0 24px 20px", color: "#bdbdbd" }}>
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
