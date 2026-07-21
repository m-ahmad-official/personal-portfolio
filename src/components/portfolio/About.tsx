import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Github, Users, UserPlus } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function About() {
  const { t } = useLang();
  const paragraphs = [t("about.p1"), t("about.p2"), t("about.p3"), t("about.p4"), t("about.p5")];
  const githubStats = [
    { Icon: Github, k: "27", v: t("about.stat.repos") },
    { Icon: Users, k: "6", v: t("about.stat.followers") },
    { Icon: UserPlus, k: "12", v: t("about.stat.following") },
  ];
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.title")} />

        <div className="grid lg:grid-cols-[380px_1fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-cyan-400/20 to-transparent" />
              <div className="absolute inset-[1px] rounded-3xl bg-card overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Muhammad Ahmed portrait"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background/90 to-transparent">
                  <div className="font-display text-lg">Muhammad Ahmed</div>
                  <div className="text-xs text-muted-foreground">{t("about.location")}</div>
                </div>
              </div>
            </div>
            <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-3xl -z-10 animate-glow-pulse" />
          </motion.div>

          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="text-muted-foreground leading-relaxed"
              >
                {p}
              </motion.p>
            ))}

            <div className="pt-6">
              <div className="flex items-center gap-2 mb-3 text-xs uppercase tracking-widest text-muted-foreground">
                <Github size={14} /> {t("about.github")}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {githubStats.map((s, i) => (
                  <motion.a
                    key={i}
                    href="https://github.com/m-ahmad-official"
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="glass rounded-2xl p-4 text-center hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                  >
                    <s.Icon size={16} className="mx-auto text-primary mb-1.5" />
                    <div className="font-display text-3xl font-bold text-primary">{s.k}</div>
                    <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
