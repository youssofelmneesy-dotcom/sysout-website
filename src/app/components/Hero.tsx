import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Language } from "../pages/MainSite";

interface HeroProps {
  language: Language;
}

export default function Hero({ language }: HeroProps) {
  const ar = language === "ar";

  return (
    <section className="relative flex min-h-[calc(100vh-6rem)] items-center">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/[0.035] blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8defff] shadow-[0_0_12px_#8defff]" />
            {ar ? "نمو الأعمال × التكنولوجيا" : "Business Growth × Technology"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl"
          >
            {ar ? (
              <>
                نبني التكنولوجيا
                <br />
                <span className="bg-gradient-to-r from-white via-[#b9f5ff] to-[#72dbea] bg-clip-text text-transparent">
                  حول طريقة نمو عملك.
                </span>
              </>
            ) : (
              <>
                Technology built
                <br />
                <span className="bg-gradient-to-r from-white via-[#b9f5ff] to-[#72dbea] bg-clip-text text-transparent">
                  around your growth.
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="mt-8 max-w-2xl text-base leading-8 text-white/55 sm:text-lg"
          >
            {ar
              ? "SYS OUT شريك في نمو الأعمال والتكنولوجيا. نبدأ من المشكلة الحقيقية، ثم نبني البرمجيات والبيانات والـAI والأنظمة الرقمية التي تحقق نتيجة واضحة."
              : "SYS OUT is a Business Growth & Technology Partner. We start with the real problem, then build the software, data, AI, and digital systems needed to create a clear outcome."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#05070b] transition hover:bg-[#c9f8ff]"
            >
              {ar ? "اكتشف ما نقدمه" : "Explore What We Do"}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#8defff]/30 hover:bg-[#8defff]/5"
            >
              {ar ? "احكِ لنا عن مشكلتك" : "Tell Us Your Problem"}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-16 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/25"
          >
            <span className="h-px w-10 bg-white/15" />
            SYS inside. OUT behind.
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/25 md:flex"
        >
          <ChevronDown size={14} />
          {ar ? "اكتشف" : "Discover"}
        </motion.a>
      </div>
    </section>
  );
}
