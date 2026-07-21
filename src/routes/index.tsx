import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Cursor } from "@/components/portfolio/Cursor";
import { ParticleBackground } from "@/components/portfolio/ParticleBackground";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Loader } from "@/components/portfolio/Loader";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { LanguageProvider } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Muhammad Ahmed — Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Muhammad Ahmed — MERN & Next.js developer crafting scalable, beautiful web applications.",
      },
      { property: "og:title", content: "Muhammad Ahmed — Full-Stack Developer" },
      {
        property: "og:description",
        content: "MERN & Next.js developer crafting scalable, beautiful web applications.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Muhammad Ahmed",
          jobTitle: "Full-Stack Developer",
          knowsAbout: ["MERN Stack", "Next.js", "React", "TypeScript", "Node.js"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Muhammad Ahmed — Portfolio",
          url: "/",
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <LanguageProvider>
      <div className="relative bg-background text-foreground">
        <SmoothScroll />
        <Loader />
        <Cursor />
        <ScrollProgress />
        <ParticleBackground />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
        <Toaster theme="dark" position="bottom-right" />
      </div>
    </LanguageProvider>
  );
}
