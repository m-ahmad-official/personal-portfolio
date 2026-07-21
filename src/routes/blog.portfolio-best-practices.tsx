import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/portfolio-best-practices")({
  component: PortfolioGuide,
  head: () => ({
    meta: [
      { title: "Portfolio Website Examples: A Developer's Guide (2026)" },
      {
        name: "description",
        content:
          "A practical guide to building a standout developer portfolio in 2026 — with portfolio website examples, must-have sections, tech stack tips, and mistakes to avoid.",
      },
      { property: "og:title", content: "Portfolio Website Examples: A Developer's Guide" },
      {
        property: "og:description",
        content:
          "Portfolio website examples and a step-by-step guide to building a developer portfolio that lands interviews and freelance work.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/blog/portfolio-best-practices" },
    ],
    links: [{ rel: "canonical", href: "/blog/portfolio-best-practices" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Portfolio Website Examples: A Developer's Guide (2026)",
          author: { "@type": "Person", name: "Muhammad Ahmed" },
          datePublished: "2026-07-18",
          mainEntityOfPage: "/blog/portfolio-best-practices",
        }),
      },
    ],
  }),
});

function PortfolioGuide() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <nav className="mb-10 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            ← Back to home
          </Link>
        </nav>

        <article className="prose prose-invert max-w-none">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Guide · 12 min read</p>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Portfolio Website Examples: A Developer's Guide to Standing Out in 2026
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Your portfolio is the single most leveraged asset in your job hunt. Recruiters spend
            under a minute scanning it before deciding whether to reach out. This guide breaks down
            what the best developer portfolio website examples get right — and how to replicate
            those patterns without the cliché "purple gradient hero + generic Inter font" trap.
          </p>

          <h2 className="mt-12 text-2xl font-semibold">
            Why your portfolio matters more than your resume
          </h2>
          <p>
            Resumes tell hiring managers what you claim to know. A portfolio proves it. Studies of
            top developer portfolios featured on communities like WeAreDevelopers show a consistent
            pattern: the strongest sites all pair concrete project outcomes with a live demo and
            source code. That combination — <em>evidence, not promises</em> — is what converts a
            visitor into an interview request.
          </p>

          <h2 className="mt-12 text-2xl font-semibold">
            The 7 sections every developer portfolio needs
          </h2>
          <ol className="mt-4 space-y-4">
            <li>
              <strong>Hero with a one-line pitch.</strong> Name, role, stack, and the problem you
              solve — visible in the first 500ms. Skip the generic "passionate developer" line.
            </li>
            <li>
              <strong>About with proof of expertise.</strong> Years shipping, teams you've worked
              with, and one specific technical strength. Link a GitHub contribution graph if it's
              healthy.
            </li>
            <li>
              <strong>Skills grouped by category.</strong> Frontend, backend, infra, tooling. Avoid
              percent bars — recruiters distrust them. A clean icon grid works better.
            </li>
            <li>
              <strong>Featured projects (3–6).</strong> Each with: problem, your role, stack, live
              demo, and repo link. This is the single highest-impact section.
            </li>
            <li>
              <strong>Case studies for 1–2 flagship projects.</strong> A one-page write-up with
              architecture diagrams and one measurable outcome (perf gain, users, revenue).
            </li>
            <li>
              <strong>Contact with a real response path.</strong> Email plus one social link. A
              working form beats a mailto for mobile users.
            </li>
            <li>
              <strong>Resume download.</strong> Recruiters still ask for one. Make it one click.
            </li>
          </ol>

          <h2 className="mt-12 text-2xl font-semibold">
            Portfolio website examples worth studying
          </h2>
          <p>
            Look at portfolios curated on WeAreDevelopers, Awwwards, and the GitHub
            "awesome-portfolio" lists. Common threads across the best ones:
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              Every project card has a <strong>visible tech stack row</strong> (React, Node,
              Postgres…).
            </li>
            <li>
              Every project has a <strong>live demo link</strong> — not just a repo.
            </li>
            <li>
              Project descriptions lead with <strong>outcome</strong>, not tools used.
            </li>
            <li>Motion is subtle: fades, small transforms, no confetti.</li>
            <li>Dark themes with one accent color outperform rainbow palettes on retention.</li>
          </ul>

          <h2 className="mt-12 text-2xl font-semibold">
            A modern tech stack for a portfolio in 2026
          </h2>
          <p>You don't need to overbuild. A production-grade portfolio can ship with:</p>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>React + TypeScript</strong> — universal, hiring managers recognize it.
            </li>
            <li>
              <strong>Tailwind CSS</strong> — fast iteration, easy theming.
            </li>
            <li>
              <strong>Framer Motion</strong> — for restrained, professional animation.
            </li>
            <li>
              <strong>React Three Fiber</strong> — one tasteful 3D element, not five.
            </li>
            <li>
              <strong>Vite or TanStack Start</strong> — instant dev feedback and SSR-ready SEO.
            </li>
          </ul>

          <h2 className="mt-12 text-2xl font-semibold">Common mistakes to avoid</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>No live demos.</strong> A repo without a hosted demo halves conversion.
            </li>
            <li>
              <strong>Autoplay music or heavy WebGL on mobile.</strong> Instant bounce.
            </li>
            <li>
              <strong>Vague descriptions.</strong> "Worked on a dashboard" tells nobody anything.
            </li>
            <li>
              <strong>Broken links.</strong> Test every link before publishing — recruiters won't
              retry.
            </li>
            <li>
              <strong>Skipping SEO.</strong> Set a real title, description, canonical, and OG tags.
            </li>
          </ul>

          <h2 className="mt-12 text-2xl font-semibold">Ship it, then iterate</h2>
          <p>
            The best portfolio is a published one. Get v1 online in a week, then update it every
            time you finish a real project. A portfolio that's been iterated on for 12 months beats
            a "perfect" one that never left localhost.
          </p>

          <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">See a live example</h3>
            <p className="mt-2 text-muted-foreground">
              This site is built with the exact stack described above — React, TypeScript, Tailwind,
              Framer Motion, and React Three Fiber on TanStack Start.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Explore the portfolio →
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
