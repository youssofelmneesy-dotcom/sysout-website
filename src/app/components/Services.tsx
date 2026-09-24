import { motion } from "motion/react";
import {
  Code2,
  Database,
  BrainCircuit,
  ShieldCheck,
  Blocks,
  TrendingUp,
} from "lucide-react";
import type { Language } from "../pages/MainSite";

const services = [
  {
    icon: Code2,
    en: {
      number: "01",
      title: "Software & Digital Systems",
      text: "Websites, web applications, backend systems, APIs, and internal tools built around the way your business operates.",
      tags: ["Web Development", "Backend", "APIs", "Business Systems"],
    },
    ar: {
      number: "01",
      title: "البرمجيات والأنظمة الرقمية",
      text: "مواقع وتطبيقات وأنظمة Backend وواجهات API وأدوات داخلية مصممة حسب طريقة تشغيل البيزنس.",
      tags: ["Web Development", "Backend", "APIs", "Business Systems"],
    },
  },
  {
    icon: Database,
    en: {
      number: "02",
      title: "Data & Intelligence",
      text: "Turn scattered data into reliable pipelines, analytics, dashboards, and insights that support better decisions.",
      tags: ["Data Engineering", "Analytics", "BI", "Data Science"],
    },
    ar: {
      number: "02",
      title: "البيانات والذكاء",
      text: "نحوّل البيانات المتفرقة إلى Pipelines موثوقة وتحليلات وDashboards وInsights تساعد على اتخاذ قرارات أفضل.",
      tags: ["Data Engineering", "Analytics", "BI", "Data Science"],
    },
  },
  {
    icon: BrainCircuit,
    en: {
      number: "03",
      title: "AI & Automation",
      text: "Practical AI solutions, intelligent workflows, LLM systems, RAG, and automation that remove repetitive work.",
      tags: ["AI", "LLMs", "RAG", "Automation"],
    },
    ar: {
      number: "03",
      title: "الذكاء الاصطناعي والأتمتة",
      text: "حلول AI عملية وWorkflows ذكية وأنظمة LLM وRAG وأتمتة تقلل الشغل المتكرر والتعقيد.",
      tags: ["AI", "LLMs", "RAG", "Automation"],
    },
  },
  {
    icon: ShieldCheck,
    en: {
      number: "04",
      title: "Cybersecurity",
      text: "Security-focused engineering and practical protection for digital systems, applications, and data.",
      tags: ["Security", "Hardening", "Reviews", "Protection"],
    },
    ar: {
      number: "04",
      title: "الأمن السيبراني",
      text: "هندسة وحماية عملية للأنظمة والتطبيقات والبيانات مع التركيز على تقليل المخاطر.",
      tags: ["Security", "Hardening", "Reviews", "Protection"],
    },
  },
  {
    icon: Blocks,
    en: {
      number: "05",
      title: "Blockchain",
      text: "Smart contracts and blockchain-based systems when the technology actually makes business sense.",
      tags: ["Smart Contracts", "Web3", "Blockchain"],
    },
    ar: {
      number: "05",
      title: "Blockchain",
      text: "Smart Contracts وأنظمة Blockchain عندما تكون التكنولوجيا مناسبة فعلًا للمشكلة ولقيمة البيزنس.",
      tags: ["Smart Contracts", "Web3", "Blockchain"],
    },
  },
  {
    icon: TrendingUp,
    en: {
      number: "06",
      title: "Brand & Growth",
      text: "Supporting digital execution across UI/UX, branding, marketing, and social presence.",
      tags: ["UI/UX", "Branding", "Marketing", "Social"],
    },
    ar: {
      number: "06",
      title: "الهوية والنمو",
      text: "دعم التنفيذ الرقمي من خلال UI/UX والـBranding والتسويق والحضور على Social Media.",
      tags: ["UI/UX", "Branding", "Marketing", "Social"],
    },
  },
];

export default function Services({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="services" className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
            {ar ? "ماذا نقدم" : "What We Do"}
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            {ar
              ? "مش قائمة Technologies. منظومة مبنية حول المشكلة."
              : "Not a technology list. A system built around the problem."}
          </h2>

          <p className="mt-6 leading-7 text-white/45">
            {ar
              ? "نجمع القدرات التي تحتاجها المشكلة بدل ما نجبر البيزنس على اختيار خدمة منفصلة لكل جزء."
              : "We bring together the capabilities a problem actually needs instead of forcing a business into disconnected services."}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const content = ar ? service.ar : service.en;

            return (
              <motion.article
                key={content.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-500 hover:-translate-y-1 hover:border-[#8defff]/20 hover:bg-white/[0.035]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      className="text-[#8defff]"
                    />
                  </div>

                  <span className="text-[10px] font-semibold tracking-[0.2em] text-white/20">
                    {content.number}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold tracking-[-0.025em] text-white">
                  {content.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/40">
                  {content.text}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {content.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10px] font-medium text-white/35"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-[#8defff]/[0.04] blur-3xl transition duration-500 group-hover:bg-[#8defff]/[0.08]" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

