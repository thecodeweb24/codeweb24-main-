import Link from "next/link";

const questions = [
  {
    question: "What services does CODEWEB24 provide?",
    answer:
      "CODEWEB24 offers website development, e-commerce, custom web apps, industry solutions, business automation, UI/UX and branding, and hosting and maintenance.",
  },
  {
    question: "Does CODEWEB24 work with businesses in Ahmedabad and across India?",
    answer:
      "CODEWEB24 welcomes project enquiries from Ahmedabad, across Gujarat and India, and for remote work worldwide. Contact the team to discuss your project.",
  },
  {
    question: "How do I discuss a website or software project?",
    answer:
      "Use the contact form and choose a service. Submitting it opens a prefilled WhatsApp message that you can review and send.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="section-label">Frequently asked questions</span>
          <h2 className="section-heading mt-6">Planning your next digital project?</h2>
        </div>

        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details key={question} className="panel-surface rounded-2xl p-5">
              <summary className="cursor-pointer text-lg font-semibold text-[var(--text)]">
                {question}
              </summary>
              <p className="mt-4 leading-7 text-[var(--muted)]">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-base text-[var(--muted)]">
          Need help planning?{" "}
          <Link
            href="/insights/business-website-planning"
            className="font-semibold text-[var(--accent)] underline"
          >
            Read the business website planning guide.
          </Link>
        </p>
      </div>
    </section>
  );
}
