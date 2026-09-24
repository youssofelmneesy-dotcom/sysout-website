import { motion } from "motion/react";
import {
  MessageSquareText,
  Compass,
  Code2,
  RefreshCw,
} from "lucide-react";
import type { Language } from "../pages/MainSite";

const steps = [
  {
    icon: MessageSquareText,
    number: "01",
    en: {
      title: "Understand",
      text: "We learn how the business works, where the friction is, and what actually needs to change.",
    },
    ar: {
      title: "نفهم",
      text: "نفهم طريقة تشغيل البيزنس، مكان التعقيد، وإيه اللي محتاج يتغير فعلًا.",
    },
  },
  {
    icon: Compass,
    number: "02",
    en: {
      title: "Define",
      text: "We turn the problem into a clear scope, priorities, solution direction, and measurable outcome.",
    },
    ar: {
      title: "نحدد",
      text: "نحوّل المشكلة إلى Scope واضح وأولويات واتجاه للحل ونتيجة نقدر نقيسها.",
    },
  },
  {
    icon: Code2,
    number: "03",
    en: {
      title: "Build",
      text: "We design and build the right combination of software, data, AI, and digital execution.",
    },
    ar: {
      title: "نبني",
      text: "نصمم ونبني المزيج المناسب من Software وData وAI والتنفيذ الرقمي.",
    },
  },
  {
    icon: RefreshCw,
    number: "04",
    en: {
      title: "Improve",
      text: "We learn from real usage and improve the system as the business evolves.",
    },
    ar: {
      title: "نطور",
      text: "نتعلم من الاستخدام الحقيقي ونطوّر النظام مع تطور البيزنس.",
    },
  },
];

export default function HowWeWork({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="process" className="border-t border-white/[0.06] bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
              {ar ? "طريقة العمل" : "How We Work"}
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              {ar ? "من المشكلة إلى النتيجة." : "From problem to outcome."}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-white/40">
            {ar
              ? "عملية واضحة تقلل الـguesswork وتخلي كل خطوة مرتبطة بالهدف."
              : "A clear process that reduces guesswork and keeps every step connected to the goal."}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const content = ar ? step.ar : step.en;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-white/[0.07] bg-[#070a10] p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={21}
                    strokeWidth={1.4}
                    className="text-[#8defff]"
                  />

                  <span className="text-[10px] font-semibold tracking-[0.2em] text-white/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-12 text-xl font-semibold text-white">
                  {content.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/40">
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
