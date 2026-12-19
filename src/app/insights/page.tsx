import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { absoluteUrl } from "@/data/seo";

const insightsUrl = absoluteUrl("/insights");
const description =
  "Practical, clear guidance from CODEWEB24 on planning websites and digital projects for businesses.";

export const metadata: Metadata = {
  title: "Website Development Insights",
  description,
  alternates: insightsUrl ? { canonical: insightsUrl } : undefined,
  openGraph: {
    type: "website",
    title: "Website Development Insights | CODEWEB24",
    description,
    url: insightsUrl,
  },
};

export default function InsightsPage() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="section-label">Insights</span>
            <h1 className="section-heading mt-6 max-w-3xl">
              Practical guidance for your next digital project.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Clear, useful information to help businesses make better website and software decisions.
            </p>
          </div>

          <article className="panel-surface max-w-3xl rounded-[2rem] p-6 sm:p-8">
            <p className="section-label">Website planning</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[var(--text)]">
              How to Plan a Business Website
            </h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">
              A practical checklist for defining goals, content, features, mobile needs, and launch checks before development begins.
            </p>
            <Link href="/insights/business-website-planning" className="primary-btn mt-6">
              Read the guide
            </Link>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
