import { motion } from "framer-motion";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-14 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        <span className="text-xs font-medium uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-4xl md:text-6xl font-bold tracking-tight"
      >
        {title.split(" ").map((w, i, arr) => (
          <span key={i} className={i === arr.length - 1 ? "text-gradient" : ""}>
            {w}
            {i < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </motion.h2>
    </div>
  );
}
