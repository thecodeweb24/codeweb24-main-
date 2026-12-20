import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl, siteOrigin } from "@/data/seo";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const service = getService(slug);
    if (!service) return { title: "Service Not Found", robots: { index: false, follow: false } };
    const url = absoluteUrl(`/services/${service.slug}`);
    return {
      title: service.title,
      description: service.description,
      alternates: url ? { canonical: url } : undefined,
      openGraph: { type: "website", title: `${service.title} | CODEWEB24`, description: service.description, url },
    };
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pageUrl = absoluteUrl(`/services/${service.slug}`);
  const serviceSchema =
    siteOrigin && pageUrl
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: service.shortTitle,
              description: service.description,
              url: pageUrl,
              provider: { "@id": `${siteOrigin}/#organization` },
              areaServed: ["Ahmedabad", "Gujarat", "India"],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
                { "@type": "ListItem", position: 2, name: "Services", item: `${siteOrigin}/#services` },
                { "@type": "ListItem", position: 3, name: service.shortTitle, item: pageUrl },
              ],
            },
          ],
        }
      : null;

  return (
    <main className="site-shell min-h-screen">
      <Header />
      <article className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--muted)]">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-[var(--text)]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/#services" className="hover:text-[var(--text)]">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.shortTitle}</li>
            </ol>
          </nav>

          {serviceSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />}

          <header className="max-w-3xl">
            <span className="section-label">{service.shortTitle}</span>
            <h1 className="section-heading mt-6">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{service.intro}</p>
          </header>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="panel-surface rounded-[1.7rem] p-6">
              <h2 className="text-2xl font-semibold text-[var(--text)]">What this service includes</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
                {service.includes.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </section>
            <section className="panel-surface rounded-[1.7rem] p-6">
              <h2 className="text-2xl font-semibold text-[var(--text)]">Typical development process</h2>
              <ol className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
                {service.process.map((item, index) => <li key={item}>{index + 1}. {item}</li>)}
              </ol>
            </section>
          </div>

          <section className="mt-6 panel-surface rounded-[1.7rem] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-[var(--text)]">Expected deliverables</h2>
            <p className="mt-3 max-w-3xl leading-8 text-[var(--muted)]">
              The final scope is confirmed before work begins. Deliverables are adjusted to the approved requirements and may vary by project.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 text-base leading-7 text-[var(--muted)]">
              {service.deliverables.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </section>

          <section className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.7rem] border border-[var(--line)] bg-[var(--accent-soft)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--text)]">Planning a project?</h2>
              <p className="mt-2 max-w-2xl text-[var(--muted)]">Share your goals, required features, target users, and preferred delivery date.</p>
            </div>
            <Link href="/#contact" className="primary-btn shrink-0">Discuss this service</Link>
          </section>

          <nav className="mt-10 flex flex-wrap gap-3" aria-label="Other services">
            {services.filter((item) => item.slug !== service.slug).slice(0, 4).map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="secondary-btn text-sm">{item.shortTitle}</Link>
            ))}
          </nav>
        </div>
      </article>
      <Footer />
    </main>
  );
}
