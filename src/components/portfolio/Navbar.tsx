import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github } from "lucide-react";
import { useLang } from "@/lib/i18n";

const links = [
  { key: "nav.home", href: "#home" },
  { key: "nav.about", href: "#about" },
  { key: "nav.skills", href: "#skills" },
  { key: "nav.projects", href: "#projects" },
  { key: "nav.contact", href: "#contact" },
];

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > lastY && y > 200);
      lastY = y;
      const sections = links.map((l) => l.href.slice(1));
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom >= 120) {
            setActive(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.35 }}
      className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-all ${
          scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]" : ""
        }`}
      >
        <a href="#home" className="font-serif text-lg font-bold tracking-tight">
          <span className="text-gradient">ahmed</span>
          <span className="text-primary">04</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {active === l.href.slice(1) && (
                  <motion.span
                    layoutId="navpill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10 border border-primary/20"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={active === l.href.slice(1) ? "text-primary" : ""}>{t(l.key)}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center rounded-full border border-border p-0.5 text-xs">
            <button
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 py-1 rounded-full transition-colors ${lang === "en" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("ur")}
              aria-pressed={lang === "ur"}
              className={`px-2.5 py-1 rounded-full transition-colors ${lang === "ur" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              UR
            </button>
          </div>
          <a
            href="https://github.com/m-ahmad-official"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
          >
            <Github size={16} />
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-full border border-border"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-4 right-4 md:hidden glass rounded-2xl p-4"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary"
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                Language
              </span>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs ${lang === "en" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("ur")}
                className={`px-3 py-1 rounded-full text-xs ${lang === "ur" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
              >
                UR
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
