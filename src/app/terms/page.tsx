import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/data/seo";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the CODEWEB24 website.",
  alternates: absoluteUrl("/terms") ? { canonical: absoluteUrl("/terms") } : undefined,
};

export default function TermsPage() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <article className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-[var(--muted)]">
          <span className="section-label">Terms</span>
          <h1 className="section-heading mt-6 text-[var(--text)]">Terms of Use</h1>
          <p>These terms cover use of the CODEWEB24 website. They do not replace a signed project agreement.</p>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Website information</h2>
            <p className="mt-3 leading-8">Service descriptions explain the work CODEWEB24 may provide and are not an offer, fixed specification, or guarantee of a particular cost or outcome. Project scope, pricing, timeline, payment terms, ownership, warranties, and support are agreed separately.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Enquiries and project content</h2>
            <p className="mt-3 leading-8">Users are responsible for ensuring that submitted project information is accurate and that they have permission to share it. Unapproved work or confidential information should not be included in an initial public enquiry.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Third-party links</h2>
            <p className="mt-3 leading-8">Some pages may link to external services or published projects. CODEWEB24 is not responsible for the operation or content of third-party websites.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Contact</h2>
            <p className="mt-3 leading-8">Questions about these terms can be sent to <a className="text-[var(--accent)] underline" href="mailto:thecodeweb24@gmail.com">thecodeweb24@gmail.com</a>.</p>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
