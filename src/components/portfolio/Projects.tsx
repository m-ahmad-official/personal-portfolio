import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import projects from "@/data/projects.json";
import { useLang } from "@/lib/i18n";
import type { MouseEvent } from "react";
import { useRef } from "react";

const sizeMap: Record<string, string> = {
  large: "md:col-span-2 md:row-span-2",
  medium: "md:col-span-2",
  small: "",
};

type Project = (typeof projects)[number];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      className={`group relative glass rounded-3xl p-6 overflow-hidden ${sizeMap[p.size] || ""} min-h-[280px] flex flex-col`}
      data-cursor-hover
    >
      {/* animated gradient border on hover */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: "linear-gradient(120deg, transparent, rgba(87,212,193,0.6), transparent)",
          maskImage: "linear-gradient(#000 0 0), linear-gradient(#000 0 0)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      {/* preview panel */}
      <div
        className={`relative mb-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br ${p.gradient}`}
      >
        {p.image ? (
          <img
            src={p.image}
            alt={`${p.name} preview`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : null}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/60" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/60" />
          <span className="h-2 w-2 rounded-full bg-green-400/60" />
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="font-display text-xl font-semibold mb-2">{p.name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="text-[11px] px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-full glass hover:text-primary hover:border-primary/30 transition-colors"
          >
            <Github size={14} /> {t("projects.code")}
          </a>
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <ExternalLink size={14} /> {t("projects.live")}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("projects.eyebrow")} title={t("projects.title")} />

        <div
          className="grid md:grid-cols-4 auto-rows-[minmax(280px,auto)] gap-5"
          style={{ perspective: 1200 }}
        >
          {(projects as Project[]).map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
