import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/data/seo";
import { services } from "@/data/services";

const url = absoluteUrl("/services");

export const metadata: Metadata = {
  title: "Web Development and Software Services",
  description: "Explore CODEWEB24 website development, e-commerce, custom web applications, automation, UI/UX, industry solutions, hosting, and maintenance services.",
  alternates: url ? { canonical: url } : undefined,
};

export default function ServicesPage() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="section-label">Services</span>
          <h1 className="section-heading mt-6 max-w-3xl">Digital services built around the business problem.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">CODEWEB24 works with businesses in Ahmedabad, Gujarat, across India, and worldwide on websites, software, e-commerce, and automation projects.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="panel-surface rounded-[1.7rem] p-6">
                <h2 className="text-2xl font-semibold text-[var(--text)]">{service.shortTitle}</h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">{service.description}</p>
                <Link href={`/services/${service.slug}`} className="link-row mt-6">Explore service →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
