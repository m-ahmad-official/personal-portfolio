import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useLang } from "@/lib/i18n";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiGithub,
  SiVercel,
  SiRailway,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skills = [
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#8CC84B" },
  { name: "Express.js", Icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
  { name: "Railway", Icon: SiRailway, color: "#c084fc" },
];

export function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("skills.eyebrow")} title={t("skills.title")} />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-6 flex flex-col items-center justify-center gap-3 aspect-square overflow-hidden"
              data-cursor-hover
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `radial-gradient(circle at center, ${s.color}20, transparent 70%)`,
                }}
              />
              <s.Icon
                size={44}
                style={{ color: s.color }}
                className="relative z-10 transition-transform group-hover:scale-110"
              />
              <span className="relative z-10 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {s.name}
              </span>
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 40px ${s.color}20`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
