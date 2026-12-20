import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { absoluteUrl } from "@/data/seo";

const homeUrl = absoluteUrl("/");
const homeDescription =
  "CODEWEB24 provides website development, e-commerce, custom web applications, UI/UX design, business automation, and hosting support for businesses in Ahmedabad and worldwide.";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Web & Software Development in Ahmedabad",
  description: homeDescription,
  alternates: homeUrl ? { canonical: homeUrl } : undefined,
  openGraph: {
    type: "website",
    title: "Web & Software Development in Ahmedabad | CODEWEB24",
    description: homeDescription,
    url: homeUrl,
  },
};

export default function Home() {
  return (
    <main className="site-shell min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Services />
      <Portfolio />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
