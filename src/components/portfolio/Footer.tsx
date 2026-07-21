import { Github, Linkedin, Instagram } from "lucide-react";
import { XIcon } from "./XIcon";
import { useLang } from "@/lib/i18n";

const socials = [
  { Icon: Github, href: "https://github.com/m-ahmad-official", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/ahmedd04", label: "LinkedIn" },
  { Icon: XIcon, href: "https://x.com/ahmed04__", label: "X" },
  { Icon: Instagram, href: "https://www.instagram.com/ahmed04.__", label: "Instagram" },
];

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative mt-20 border-t border-border">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="container mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="font-serif text-lg font-bold">
          <span className="text-gradient">ahmed</span>
          <span className="text-primary">04</span>
        </a>
        <p className="text-sm text-muted-foreground">{t("footer.rights")}</p>
        <div className="flex gap-2">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="h-9 w-9 rounded-full glass flex items-center justify-center hover:text-primary hover:border-primary/40 hover:scale-110 transition-all"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
