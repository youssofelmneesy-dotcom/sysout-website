import { motion } from "motion/react";
import { ArrowUpRight, Circle } from "lucide-react";
import type { Language } from "../pages/MainSite";

const projects = [
  {
    en: {
      status: "Current Build",
      title: "Golden Gym",
      category: "Business Landing Page",
      description:
        "A focused digital presence for a gym, designed around visibility, trust, and turning interest into real visits and inquiries.",
    },
    ar: {
      status: "قيد التنفيذ",
      title: "Golden Gym",
      category: "Business Landing Page",
      description:
        "واجهة رقمية مركزة لجيم، مبنية حول الظهور والثقة وتحويل الاهتمام إلى زيارات واستفسارات حقيقية.",
    },
    type: "gym",
  },
  {
    en: {
      status: "Current Build",
      title: "ShereDent",
      category: "Clinic Landing Page",
      description:
        "A clear digital front door for a clinic, focused on presenting the service professionally and making the next step easier.",
    },
    ar: {
      status: "قيد التنفيذ",
      title: "ShereDent",
      category: "Clinic Landing Page",
      description:
        "واجهة رقمية واضحة لعيادة، تركز على عرض الخدمة بشكل احترافي وتسهيل الخطوة التالية للمستخدم.",
    },
    type: "clinic",
  },
];

export default function Portfolio({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="work" className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
            {ar ? "أعمال مختارة" : "Selected Work"}
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            {ar ? "مشاريع بنبنيها دلوقتي." : "Work we're building now."}
          </h2>

          <p className="mt-6 leading-7 text-white/45">
            {ar
              ? "نحن في مرحلة مبكرة، لذلك نعرض العمل الحالي بوضوح بدل ما نملأ الموقع بمشاريع أو أرقام غير حقيقية."
              : "We're early, so we show the work we're actually building instead of filling the site with projects or numbers that aren't real."}
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => {
            const content = ar ? project.ar : project.en;

            return (
              <motion.article
                key={project.en.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]"
              >
                <div className="relative h-64 overflow-hidden border-b border-white/[0.07] bg-[#080c12]">
                  <ProjectVisual type={project.type} />

                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                    <Circle
                      size={7}
                      fill="currentColor"
                      className="text-[#8defff]"
                    />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">
                      {content.status}
                    </span>
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8defff]/55">
                        {content.category}
                      </p>

                      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                        {content.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-white/20 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8defff]"
                    />
                  </div>

                  <p className="mt-5 max-w-xl text-sm leading-6 text-white/40">
                    {content.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "gym") {
    return (
      <div className="h-full p-6">
        <div className="h-full rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#111922] to-[#070a0f] p-5">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded-full bg-white/10" />
            <div className="h-2 w-12 rounded-full bg-[#8defff]/20" />
          </div>

          <div className="mt-12 max-w-[65%]">
            <div className="h-5 w-full rounded bg-white/10" />
            <div className="mt-2 h-5 w-4/5 rounded bg-white/10" />
            <div className="mt-5 h-8 w-24 rounded-lg bg-[#8defff]/15" />
          </div>

          <div className="mt-8 flex gap-2">
            <div className="h-12 flex-1 rounded-lg border border-white/[0.06] bg-white/[0.025]" />
            <div className="h-12 flex-1 rounded-lg border border-white/[0.06] bg-white/[0.025]" />
            <div className="h-12 flex-1 rounded-lg border border-white/[0.06] bg-white/[0.025]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-6">
      <div className="h-full rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#10151c] to-[#070a0f] p-5">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-white/10" />
          <div className="h-7 w-7 rounded-full border border-white/10" />
        </div>

        <div className="mt-10 grid grid-cols-[1.2fr_.8fr] gap-3">
          <div className="h-28 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4">
            <div className="h-3 w-20 rounded bg-white/10" />
            <div className="mt-7 h-5 w-28 rounded bg-white/10" />
          </div>

          <div className="h-28 rounded-xl border border-[#8defff]/10 bg-[#8defff]/[0.025]" />
        </div>

        <div className="mt-3 h-16 rounded-xl border border-white/[0.06] bg-white/[0.025]" />
      </div>
    </div>
  );
}