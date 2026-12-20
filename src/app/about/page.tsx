import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/data/seo";

const url = absoluteUrl("/about");

export const metadata: Metadata = {
  title: "About CODEWEB24",
  description: "Learn how CODEWEB24 approaches web design, software development, e-commerce, UI/UX, and business automation for companies in Ahmedabad and worldwide.",
  alternates: url ? { canonical: url } : undefined,
};

export default function AboutPage() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <span className="section-label">About CODEWEB24</span>
          <h1 className="section-heading mt-6 max-w-3xl">A practical digital development partner.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            CODEWEB24 is a web design and software development company in Ahmedabad, Gujarat, India. The team develops websites, e-commerce experiences, custom web applications, interfaces, and business automation for local and remote clients.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="panel-surface rounded-[1.7rem] p-6">
              <h2 className="text-2xl font-semibold text-[var(--text)]">How we work</h2>
              <p className="mt-3 leading-8 text-[var(--muted)]">We clarify the business goal, understand the people using the system, define an achievable scope, develop in clear stages, test the important journeys, and support the approved launch.</p>
            </section>
            <section className="panel-surface rounded-[1.7rem] p-6">
              <h2 className="text-2xl font-semibold text-[var(--text)]">What we prioritize</h2>
              <p className="mt-3 leading-8 text-[var(--muted)]">Useful content, responsive interfaces, maintainable implementation, accessibility, measurable conversion paths, and honest communication about requirements and tradeoffs.</p>
            </section>
          </div>

          <section className="mt-8 rounded-[1.7rem] border border-[var(--line)] bg-[var(--accent-soft)] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-[var(--text)]">Start with an informed project conversation</h2>
            <p className="mt-3 max-w-3xl leading-8 text-[var(--muted)]">Share the problem to solve, target users, required features, existing systems, and available content or examples. We can then identify the appropriate scope and next steps.</p>
            <Link href="/#contact" className="primary-btn mt-6">Contact CODEWEB24</Link>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
