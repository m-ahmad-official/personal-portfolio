import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ur";

type Dict = Record<string, string>;

const translations: Record<Lang, Dict> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.language": "Language",
    "hero.badge": "Full-Stack Web Developer",
    "hero.tagline": "Building digital experiences",
    "hero.desc":
      "MERN Stack & Next.js developer passionate about crafting scalable web applications with clean code and intuitive interfaces.",
    "hero.cta.projects": "View Projects",
    "hero.cta.resume": "Download Resume",
    "about.eyebrow": "About",
    "about.title": "A little about me.",
    "about.location": "Karachi, Pakistan",
    "about.github": "GitHub Stats",
    "about.stat.repos": "Public Repositories",
    "about.stat.followers": "Followers",
    "about.stat.following": "Following",
    "about.p1":
      "I'm Muhammad Ahmed, a Full Stack Web Developer specializing in building scalable, responsive, and user-friendly web applications.",
    "about.p2":
      "I completed my Full Stack Web Developer Internship at Nexsoft Solutions, where I built 13 real-world projects from scratch — from responsive landing pages to real-time chat applications and full-stack task management systems with team collaboration features.",
    "about.p3":
      "My core stack includes Next.js, React, Node.js, Express, MongoDB, TypeScript, and Socket.io. I focus on writing clean code, building intuitive interfaces, and delivering production-ready applications.",
    "about.p4":
      "Currently pursuing BSCS at Virtual University of Pakistan while continuously expanding my skills in modern web technologies.",
    "about.p5": "Open to freelance projects and full-time opportunities.",
    "skills.eyebrow": "Skills",
    "skills.title": "Tools I work with",
    "projects.eyebrow": "Projects",
    "projects.title": "Things I've built",
    "projects.code": "Code",
    "projects.live": "Live",
    "contact.eyebrow": "Contact",
    "contact.title": "Let's work together",
    "contact.intro":
      "Whether you have a project idea, an opportunity, or just want to say hello — my inbox is always open.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.location": "Location",
    "contact.locationValue": "Karachi, Pakistan",
    "contact.follow": "Follow",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.namePh": "Your name",
    "contact.form.emailPh": "you@domain.com",
    "contact.form.messagePh": "Tell me about your idea...",
    "contact.form.send": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.err.fill": "Please fill out every field.",
    "contact.err.email": "Please enter a valid email.",
    "contact.err.generic": "Could not send message. Please try again.",
    "contact.ok": "Message sent — I'll be in touch soon.",
    "footer.rights": "© 2026 by Muhammad Ahmed · All rights reserved",
  },
  ur: {
    "nav.home": "ہوم",
    "nav.about": "میرے بارے میں",
    "nav.skills": "مہارتیں",
    "nav.projects": "پروجیکٹس",
    "nav.contact": "رابطہ",
    "nav.language": "زبان",
    "hero.badge": "فل-اسٹیک ویب ڈویلپر",
    "hero.tagline": "ڈیجیٹل تجربات کی تعمیر",
    "hero.desc":
      "MERN اسٹیک اور Next.js ڈویلپر — صاف کوڈ اور بدیہی انٹرفیس کے ساتھ قابلِ توسیع ویب ایپلی کیشنز بنانے کا شوق۔",
    "hero.cta.projects": "پروجیکٹس دیکھیں",
    "hero.cta.resume": "ریزیومے ڈاؤن لوڈ کریں",
    "about.eyebrow": "میرے بارے میں",
    "about.title": "میرا مختصر تعارف۔",
    "about.location": "کراچی، پاکستان",
    "about.github": "گٹ ہب اعداد و شمار",
    "about.stat.repos": "پبلک ریپوزٹریز",
    "about.stat.followers": "فالوورز",
    "about.stat.following": "فالوونگ",
    "about.p1":
      "میں محمد احمد ہوں، ایک فل اسٹیک ویب ڈویلپر جو قابلِ توسیع، ریسپانسیو اور صارف دوست ویب ایپلی کیشنز بنانے میں مہارت رکھتا ہے۔",
    "about.p2":
      "میں نے Nexsoft Solutions میں فل اسٹیک ویب ڈویلپر انٹرن شپ مکمل کی، جہاں میں نے 13 حقیقی پروجیکٹس شروع سے بنائے — ریسپانسیو لینڈنگ پیجز سے لے کر ریئل ٹائم چیٹ ایپلی کیشنز اور ٹیم تعاون کی خصوصیات کے ساتھ فل اسٹیک ٹاسک مینجمنٹ سسٹمز تک۔",
    "about.p3":
      "میرا بنیادی اسٹیک Next.js، React، Node.js، Express، MongoDB، TypeScript اور Socket.io پر مشتمل ہے۔ میری توجہ صاف کوڈ لکھنے، بدیہی انٹرفیس بنانے اور پروڈکشن ریڈی ایپلی کیشنز فراہم کرنے پر ہے۔",
    "about.p4":
      "اس وقت ورچوئل یونیورسٹی آف پاکستان سے BSCS کر رہا ہوں اور جدید ویب ٹیکنالوجیز میں اپنی مہارتوں کو مسلسل بڑھا رہا ہوں۔",
    "about.p5": "فری لانس پروجیکٹس اور فل ٹائم مواقع کے لیے دستیاب ہوں۔",
    "skills.eyebrow": "مہارتیں",
    "skills.title": "میرے استعمال کردہ ٹولز",
    "projects.eyebrow": "پروجیکٹس",
    "projects.title": "میں نے کیا بنایا",
    "projects.code": "کوڈ",
    "projects.live": "لائیو",
    "contact.eyebrow": "رابطہ",
    "contact.title": "آئیے مل کر کام کریں",
    "contact.intro":
      "چاہے آپ کے پاس پروجیکٹ کا آئیڈیا ہو، کوئی موقع ہو، یا صرف سلام کہنا ہو — میرا ان باکس ہمیشہ کھلا ہے۔",
    "contact.email": "ای میل",
    "contact.phone": "فون",
    "contact.location": "مقام",
    "contact.locationValue": "کراچی، پاکستان",
    "contact.follow": "فالو کریں",
    "contact.form.name": "نام",
    "contact.form.email": "ای میل",
    "contact.form.message": "پیغام",
    "contact.form.namePh": "آپ کا نام",
    "contact.form.emailPh": "you@domain.com",
    "contact.form.messagePh": "اپنے آئیڈیا کے بارے میں بتائیں...",
    "contact.form.send": "پیغام بھیجیں",
    "contact.form.sending": "بھیجا جا رہا ہے...",
    "contact.err.fill": "براہ کرم تمام خانے پُر کریں۔",
    "contact.err.email": "براہ کرم درست ای میل درج کریں۔",
    "contact.err.generic": "پیغام نہیں بھیجا جا سکا۔ دوبارہ کوشش کریں۔",
    "contact.ok": "پیغام بھیج دیا گیا — میں جلد رابطہ کروں گا۔",
    "footer.rights": "© 2026 محمد احمد · جملہ حقوق محفوظ ہیں",
  },
};

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (stored === "en" || stored === "ur") setLangState(stored);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => translations[lang][key] ?? translations.en[key] ?? key;

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
