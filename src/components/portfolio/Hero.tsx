import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { ThreeScene } from "./ThreeScene";
import { useLang } from "@/lib/i18n";

export function Hero() {
  const { t } = useLang();
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* radial glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-210 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span className="text-xs font-medium text-muted-foreground">{t("hero.badge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight"
          >
            Muhammad Ahmed
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-2xl md:text-3xl text-muted-foreground font-light"
          >
            {t("hero.tagline")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-lg text-muted-foreground leading-relaxed"
          >
            {t("hero.desc")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground overflow-hidden hover:scale-[1.03] transition-transform glow-primary"
            >
              <span className="relative z-10">{t("hero.cta.projects")}</span>
              <ArrowUpRight
                size={18}
                className="relative z-10 group-hover:rotate-45 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="/muhammad-ahmed-resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-medium hover:border-primary/40 hover:text-primary transition-colors"
            >
              <Download size={18} />
              <span>{t("hero.cta.resume")}</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative h-[400px] md:h-[520px] w-full"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <ThreeScene />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
