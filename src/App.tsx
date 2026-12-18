import { Contact } from "@/components/Contact";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Experience } from "@/components/Experience";
import { FeaturedTool } from "@/components/FeaturedTool";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Philosophy } from "@/components/Philosophy";
import { Practice } from "@/components/Practice";

export default function App() {
  return (
    <ErrorBoundary>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ice focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-950"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Experience />
        <Practice />
        <Philosophy />
        <FeaturedTool />
        <Contact />
      </main>
      <Footer />
    </ErrorBoundary>
  );
}
