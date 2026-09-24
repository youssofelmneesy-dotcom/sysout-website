import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "../pages/MainSite";

export default function About({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="about" className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: ar ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
              {ar ? "الفكرة" : "The Idea"}
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              {ar ? "نبدأ بالمشكلة، لا بالتكنولوجيا." : "Start with the problem. Not the technology."}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl"
          >
            <p className="text-lg leading-8 text-white/65">
              {ar
                ? "SYS OUT موجود لسبب بسيط: التكنولوجيا المفروض تقلل التعقيد، وتخلق مساحة للنمو، وتساعد البيزنس يتحرك بشكل أذكى."
                : "SYS OUT exists for a simple reason: technology should reduce friction, create leverage, and help a business move forward."}
            </p>

            <p className="mt-6 leading-8 text-white/45">
              {ar
                ? "نفهم المشكلة أولًا، ونفهم البيزنس الذي وراءها، ثم نختار المزيج المناسب من البرمجيات والبيانات والـAI والتنفيذ الرقمي. لا نبني لمجرد أن تكنولوجيا جديدة أصبحت ترند."
                : "We understand the problem first and the business behind it, then choose the right combination of software, data, AI, and digital execution. We don't build simply because a technology is trending."}
            </p>

            <a
              href="#process"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#8defff]"
            >
              {ar ? "كيف نعمل" : "See how we work"}
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
