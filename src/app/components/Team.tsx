import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "../pages/MainSite";

const team = [
  {
    name: "Youssof Elfaidy",
    role: {
      en: "Founder & CEO · Technology",
      ar: "المؤسس والرئيس التنفيذي · التكنولوجيا",
    },
    image: "/photos/youssof.jpg",
    portfolio: "https://youssof-elfaidy-portfolio.vercel.app/",
  },
  {
    name: "Adham Haiba",
    role: {
      en: "Data Engineering · Data Science & Analytics",
      ar: "هندسة البيانات · علم وتحليل البيانات",
    },
    image: "/photos/adham.png",
    portfolio: "https://adham1611.github.io/Professional-Portfolio-Website/",
  },
  {
    name: "Ziad Amen",
    role: {
      en: "Growth & Marketing",
      ar: "النمو والتسويق",
    },
    image: "/photos/ziad.jpg",
    portfolio: "https://ziad-portfolio-pink.vercel.app/",
  },
];




export default function Team({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="team" className="border-t border-white/[0.06] bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
            {ar ? "الفريق" : "The Team"}
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            {ar ? "الناس وراء SYS OUT." : "The people behind SYS OUT."}
          </h2>

          <p className="mt-6 leading-7 text-white/45">
            {ar
              ? "فريق صغير الآن، لكن كل دور له مسؤولية واضحة في بناء الشركة وما تقدمه."
              : "A small team today, with clear ownership across technology, data, and growth."}
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {team.map((member, index) => (
            <motion.a
              key={member.name}
              href={member.portfolio}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070a10] transition duration-500 hover:-translate-y-1 hover:border-[#8defff]/20"
            >
              {/* IMPORTANT:
                  No gray overlay.
                  Image stays natural.
              */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0b0f15]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.025] group-hover:brightness-[1.04]"
                />

                {/* Very subtle bottom fade only for readability */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070a10] via-[#070a10]/30 to-transparent opacity-70" />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/25 text-white/50 backdrop-blur-md transition group-hover:border-[#8defff]/30 group-hover:text-[#8defff]">
                  <ArrowUpRight
                    size={15}
                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-white">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm leading-5 text-white/40">
                  {ar ? member.role.ar : member.role.en}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

