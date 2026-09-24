import { motion } from "motion/react";
import {
  CircleDot,
  Target,
  Scaling,
  Workflow,
} from "lucide-react";
import type { Language } from "../pages/MainSite";

const values = [
  {
    icon: CircleDot,
    en: {
      title: "Problem First",
      text: "We start with the business problem, not the tool.",
    },
    ar: {
      title: "المشكلة أولًا",
      text: "نبدأ من مشكلة البيزنس، وليس من الأداة أو التكنولوجيا.",
    },
  },
  {
    icon: Target,
    en: {
      title: "Outcome Driven",
      text: "Every build should create a useful business result.",
    },
    ar: {
      title: "النتيجة أولًا",
      text: "كل ما نبنيه يجب أن يحقق نتيجة مفيدة وواضحة.",
    },
  },
  {
    icon: Scaling,
    en: {
      title: "Built to Evolve",
      text: "Systems should grow and adapt with the business.",
    },
    ar: {
      title: "قابل للتطور",
      text: "نبني أنظمة تستطيع التطور مع نمو البيزنس.",
    },
  },
  {
    icon: Workflow,
    en: {
      title: "One System",
      text: "Technology, data, and operations should work together.",
    },
    ar: {
      title: "منظومة واحدة",
      text: "التكنولوجيا والبيانات والعمليات يجب أن تعمل معًا.",
    },
  },
];

export default function Values({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
            {ar ? "كيف نفكر" : "How We Think"}
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
            {ar ? "المبادئ وراء كل قرار." : "The principles behind every decision."}
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            const content = ar ? value.ar : value.en;

            return (
              <motion.div
                key={content.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-[#070a10] p-7 transition hover:bg-[#0a0f16]"
              >
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#8defff]"
                />

                <h3 className="mt-8 text-base font-semibold text-white">
                  {content.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/40">
                  {content.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
