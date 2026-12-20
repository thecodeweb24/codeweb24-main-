import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/data/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for enquiries submitted to CODEWEB24.",
  alternates: absoluteUrl("/privacy") ? { canonical: absoluteUrl("/privacy") } : undefined,
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <article className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-[var(--muted)]">
          <span className="section-label">Privacy</span>
          <h1 className="section-heading mt-6 text-[var(--text)]">Privacy Policy</h1>
          <p>This page describes the limited information handling used by this website. Project-specific privacy obligations should be documented separately in a proposal or agreement.</p>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Information you provide</h2>
            <p className="mt-3 leading-8">The contact form prepares a WhatsApp message containing the name, email, phone, country, state, selected service, and project details you enter. It does not submit these values to a CODEWEB24 server through the form. You can review the message before sending it through WhatsApp.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">How information is used</h2>
            <p className="mt-3 leading-8">Contact information sent to CODEWEB24 is used to respond to an enquiry, discuss an appropriate project scope, and provide related services. Do not include passwords, payment details, or sensitive personal information in an initial enquiry.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Third-party services</h2>
            <p className="mt-3 leading-8">Sending a WhatsApp message opens WhatsApp or WhatsApp Web, which is operated by a third party and governed by its own privacy terms. Hosting providers may process standard request logs for security and delivery.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-[var(--text)]">Contact</h2>
            <p className="mt-3 leading-8">For privacy questions or to request removal of an enquiry, email <a className="text-[var(--accent)] underline" href="mailto:thecodeweb24@gmail.com">thecodeweb24@gmail.com</a>.</p>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
