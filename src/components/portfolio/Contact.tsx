import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { Github, Linkedin, Instagram } from "lucide-react";
import { XIcon } from "./XIcon";
import { toast } from "sonner";
import { SectionHeading } from "./SectionHeading";
import emailjs from "@emailjs/browser";
import { useLang } from "@/lib/i18n";

const socials = [
  { Icon: Github, href: "https://github.com/m-ahmad-official", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/ahmedd04", label: "LinkedIn" },
  { Icon: XIcon, href: "https://x.com/ahmed04__", label: "X" },
  { Icon: Instagram, href: "https://www.instagram.com/ahmed04.__", label: "Instagram" },
];

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export function Contact() {
  const { t } = useLang();
  const info = [
    {
      Icon: Mail,
      label: t("contact.email"),
      value: "aq320646@email.com",
      href: "mailto:aq320646@email.com",
    },
    { Icon: Phone, label: t("contact.phone"), value: "+92 370 5929065", href: "tel:+923705929065" },
    { Icon: MapPin, label: t("contact.location"), value: t("contact.locationValue") },
  ];
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error(t("contact.err.fill"));
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error(t("contact.err.email"));
      return;
    }
    setLoading(true);
    try {
      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        throw new Error("EmailJS is not configured. Set VITE_EMAILJS_* environment variables.");
      }
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      toast.success(t("contact.ok"));
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : t("contact.err.generic"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("contact.eyebrow")} title={t("contact.title")} />
        <p className="text-center text-muted-foreground max-w-2xl mx-auto -mt-6 mb-14">
          {t("contact.intro")}
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {info.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {label}
                  </div>
                  <div className="font-medium">{value}</div>
                </div>
              </a>
            ))}

            <div className="pt-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                {t("contact.follow")}
              </div>
              <div className="flex gap-3">
                {socials.map(({ Icon, href, label }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.15 }}
                    className="h-12 w-12 rounded-xl glass flex items-center justify-center hover:text-primary hover:border-primary/40 hover:shadow-[0_0_30px_rgba(87,212,193,0.4)] transition-all"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={submit}
            className="glass rounded-3xl p-8 space-y-4 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl" />
            <div>
              <label
                htmlFor="contact-name"
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                {t("contact.form.name")}
              </label>
              <input
                id="contact-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="mt-1.5 w-full bg-transparent border-0 border-b border-border py-2.5 focus:border-primary focus:outline-none transition-colors"
                placeholder={t("contact.form.namePh")}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                {t("contact.form.email")}
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={200}
                className="mt-1.5 w-full bg-transparent border-0 border-b border-border py-2.5 focus:border-primary focus:outline-none transition-colors"
                placeholder={t("contact.form.emailPh")}
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                {t("contact.form.message")}
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1500}
                rows={5}
                className="mt-1.5 w-full bg-transparent border-0 border-b border-border py-2.5 focus:border-primary focus:outline-none transition-colors resize-none"
                placeholder={t("contact.form.messagePh")}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group w-full mt-4 relative inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-medium text-primary-foreground overflow-hidden disabled:opacity-70 hover:scale-[1.01] transition-transform glow-primary"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>{t("contact.form.sending")}</span>
                </>
              ) : (
                <>
                  <span>{t("contact.form.send")}</span>
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
