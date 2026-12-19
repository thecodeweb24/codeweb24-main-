import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { absoluteUrl, siteOrigin } from "@/data/seo";

const articleTitle = "How to Plan a Business Website";
const articleDescription =
  "A practical guide to planning a business website: set goals, map content, choose features, plan for mobile, and check the launch.";
const articleUrl = absoluteUrl("/insights/business-website-planning");
const insightsUrl = absoluteUrl("/insights");
const homeUrl = absoluteUrl("/");

export const metadata: Metadata = {
  title: articleTitle,
  description: articleDescription,
  alternates: articleUrl ? { canonical: articleUrl } : undefined,
  openGraph: {
    type: "article",
    title: `${articleTitle} | CODEWEB24`,
    description: articleDescription,
    url: articleUrl,
    publishedTime: "2026-12-19",
  },
  twitter: {
    card: "summary",
    title: `${articleTitle} | CODEWEB24`,
    description: articleDescription,
  },
};

const articleStructuredData =
  siteOrigin && articleUrl && insightsUrl && homeUrl
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${articleUrl}#article`,
            headline: articleTitle,
            description: articleDescription,
            datePublished: "2026-12-19",
            author: {
              "@type": "Organization",
              name: "CODEWEB24",
              url: siteOrigin,
            },
            publisher: { "@id": `${siteOrigin}/#organization` },
            mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
            inLanguage: "en",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
              { "@type": "ListItem", position: 2, name: "Insights", item: insightsUrl },
              { "@type": "ListItem", position: 3, name: articleTitle, item: articleUrl },
            ],
          },
        ],
      }
    : null;

export default function BusinessWebsitePlanningGuide() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <article className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--muted)]">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-[var(--text)]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/insights" className="hover:text-[var(--text)]">Insights</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{articleTitle}</li>
            </ol>
          </nav>

          <header className="mb-10">
            <span className="section-label">Website planning</span>
            <h1 className="section-heading mt-6">{articleTitle}</h1>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              A useful business website starts with clear goals and content—not just a choice of colors or a list of features.
              Use this checklist to plan a project before requesting a quote.
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              By CODEWEB24 · <time dateTime="2026-12-19">December 19, 2026</time>
            </p>
          </header>

          {articleStructuredData && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
            />
          )}

          <div className="space-y-8 text-base leading-8 text-[var(--muted)]">
            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                1. Decide what the website needs to do
              </h2>
              <p>
                Choose the main outcome first: explain a service, receive enquiries, sell products, or support an existing business process.
                A site can support several goals, but one primary action helps guide its content and navigation.
              </p>
              <p className="mt-3">
                Write down who the intended visitor is, what they need to understand, and what they should do next. For example, a local
                service business may need clear service details and a quick enquiry path, while an online shop needs product discovery and
                a reliable checkout.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                2. Map the pages and prepare the content
              </h2>
              <p>
                List the pages visitors need before designing the site. Common starting points are Home, Services, Projects or Work, About,
                and Contact. Add a page only when it answers a distinct customer need and contains useful information.
              </p>
              <p className="mt-3">
                Gather accurate service descriptions, contact details, project examples you are allowed to publish, and answers to common
                customer questions. Clear headings and descriptive links help both visitors and search engines understand each page.
                Google&apos;s{" "}
                <a
                  href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline"
                >
                  SEO Starter Guide
                </a>{" "}
                explains how useful content and crawlable links support discovery.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                3. Separate essential features from optional ones
              </h2>
              <p>
                Describe required behavior in plain language: a contact form, product catalogue, payment step, booking flow, or connection
                to another system. Identify which features are necessary for launch and which can wait. This makes estimates easier to
                compare and reduces the risk of paying for features that do not serve the site&apos;s goal.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                4. Plan for mobile, accessibility, and speed
              </h2>
              <p>
                Review the site on a phone as well as a desktop. Navigation, text, buttons, images, and forms should remain usable at
                narrow widths. Use labels for form fields, meaningful alternative text for informative images, and keyboard-accessible
                controls.
              </p>
              <p className="mt-3">
                Performance is part of the user experience. Google&apos;s{" "}
                <a
                  href="https://web.dev/articles/vitals"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline"
                >
                  Core Web Vitals guidance
                </a>{" "}
                covers loading, responsiveness, and visual stability. Measure real visitors when field data is available rather than
                relying only on one lab score.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                5. Agree on scope before comparing cost or timelines
              </h2>
              <p>
                Website cost and delivery time depend on the number of page types, content readiness, design needs, integrations, and
                testing requirements. Ask for the deliverables, assumptions, revision process, launch responsibilities, and ongoing
                support to be stated clearly. A price without scope is difficult to compare fairly.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                6. Use a launch checklist
              </h2>
              <p>
                Before launch, check important links, forms, phone and email actions, page titles, mobile layouts, image alternatives, and
                the not-found page. Confirm the production domain uses HTTPS, that the sitemap lists canonical public pages, and that
                preview deployments are not indexed. After launch, review enquiries and search performance to decide what to improve next.
              </p>
            </section>

            <section className="panel-surface rounded-[1.7rem] p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                Planning a website or custom web application?
              </h2>
              <p className="mt-3">
                CODEWEB24 works with enquiries from Ahmedabad, Gujarat, across India, and for remote projects worldwide. Share your goals,
                audience, required features, and any examples you can disclose.
              </p>
              <Link href="/#contact" className="primary-btn mt-6">
                Discuss your project
              </Link>
            </section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
