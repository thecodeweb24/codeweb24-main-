import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <Header />
      <section className="flex flex-1 items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="panel-surface mx-auto w-full max-w-2xl rounded-[2rem] p-8 text-center sm:p-12">
          <p className="section-label">404 · Page not found</p>
          <h1 className="section-heading mt-6">This page isn&apos;t here.</h1>
          <p className="mt-5 text-base leading-7 text-[var(--muted)]">
            The page may have moved or the link may be incorrect. Return home or contact CODEWEB24 about your project.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="primary-btn">
              Back to Home
            </Link>
            <Link href="/#contact" className="secondary-btn">
              Contact CODEWEB24
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
