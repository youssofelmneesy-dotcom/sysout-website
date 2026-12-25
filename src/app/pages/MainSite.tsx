import SEO from '../components/SEO';
import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Values from "../components/Values";
import Team from "../components/Team";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import HowWeWork from "../components/HowWeWork";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { Menu, X, Languages } from "lucide-react";

export type Language = "en" | "ar";

export default function MainSite() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";

    const saved = localStorage.getItem("sysout-language");

    return saved === "ar" ? "ar" : "en";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    localStorage.setItem("sysout-language", language);
  }, [language]);

  const changeLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    setMobileMenuOpen(false);
  };

  const navItems = [
    {
      label: language === "ar" ? "ماذا نقدم" : "What We Do",
      href: "#services",
    },
    {
      label: language === "ar" ? "كيف نعمل" : "How We Work",
      href: "#process",
    },
    {
      label: language === "ar" ? "أعمالنا" : "Selected Work",
      href: "#work",
    },
    {
      label: language === "ar" ? "الفريق" : "Team",
      href: "#team",
    },
    {
      label: language === "ar" ? "تواصل معنا" : "Contact",
      href: "#contact",
    },
  ];

  return (
    <>
      <SEO title="SYS OUT | Business Growth & Technology Partner in Fayoum, Egypt" description="SYS OUT helps businesses in Fayoum and across Egypt solve real problems through software, websites, data analytics, AI, automation and digital systems." path="/" />
      <div
      className="min-h-screen bg-[#05070b] text-white"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-[#070a10]/85 px-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6">
            {/* Logo */}
            <a
              href="#top"
              className="group flex items-center gap-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="text-xl font-bold tracking-[-0.04em] text-white sm:text-2xl">
                SYS
                <span className="bg-gradient-to-r from-[#dce5eb] via-[#8defff] to-[#ffffff] bg-clip-text text-transparent">
                  {" "}OUT
                </span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-white/65 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              ))}

              {/* Language Switcher */}
              <LanguageSwitcher
                language={language}
                onChange={changeLanguage}
              />
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageSwitcher
                language={language}
                onChange={changeLanguage}
                compact
              />

              <button
                type="button"
                aria-label={
                  mobileMenuOpen ? "Close navigation" : "Open navigation"
                }
                onClick={() => setMobileMenuOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition hover:border-[#8defff]/30 hover:bg-[#8defff]/5"
              >
                {mobileMenuOpen ? (
                  <X size={19} strokeWidth={1.7} />
                ) : (
                  <Menu size={19} strokeWidth={1.7} />
                )}
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-2 rounded-2xl border border-white/10 bg-[#070a10]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-4 py-3.5 text-sm font-medium text-white/70 transition hover:bg-white/[0.04] hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-2 border-t border-white/10 pt-3">
                  <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    {language === "ar" ? "اللغة" : "Language"}
                  </p>

                  <div className="flex gap-2 px-1">
                    <LanguageOption
                      active={language === "en"}
                      onClick={() => changeLanguage("en")}
                    >
                      English
                    </LanguageOption>

                    <LanguageOption
                      active={language === "ar"}
                      onClick={() => changeLanguage("ar")}
                    >
                      العربية
                    </LanguageOption>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main id="top" className="overflow-hidden pt-24">
        <Hero language={language} />
        <About language={language} />
        <Values language={language} />
        <Services language={language} />
        <HowWeWork language={language} />
        <Portfolio language={language} />
        <Team language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
      </div>
    </>
  );
}

function LanguageSwitcher({
  language,
  onChange,
  compact = false,
}: {
  language: Language;
  onChange: (language: Language) => void;
  compact?: boolean;
}) {
  return (
    <div className="relative flex items-center rounded-xl border border-white/10 bg-white/[0.03] p-1">
      <Languages
        size={14}
        strokeWidth={1.6}
        className="mx-1.5 text-white/45"
      />

      <button
        type="button"
        onClick={() => onChange("en")}
        className={`rounded-lg px-2 py-1 text-[11px] font-semibold tracking-wide transition ${
          language === "en"
            ? "bg-white/10 text-white"
            : "text-white/40 hover:text-white/75"
        }`}
      >
        {compact ? "EN" : "EN"}
      </button>

      <span className="text-white/15">/</span>

      <button
        type="button"
        onClick={() => onChange("ar")}
        className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
          language === "ar"
            ? "bg-white/10 text-white"
            : "text-white/40 hover:text-white/75"
        }`}
      >
        AR
      </button>
    </div>
  );
}

function LanguageOption({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-xl border px-4 py-2.5 text-sm transition ${
        active
          ? "border-[#8defff]/30 bg-[#8defff]/10 text-[#c9f8ff]"
          : "border-white/10 bg-white/[0.02] text-white/50 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

