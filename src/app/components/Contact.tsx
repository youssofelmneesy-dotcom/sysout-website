import { motion } from "motion/react";
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import type { Language } from "../pages/MainSite";

export default function Contact({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <section id="contact" className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
          <div className="grid lg:grid-cols-[1.15fr_.85fr]">
            <div className="relative overflow-hidden p-8 sm:p-12 lg:p-16">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#8defff]/[0.05] blur-[100px]" />

              <p className="relative text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8defff]/60">
                {ar ? "لنتحدث" : "Let's Talk"}
              </p>

              <h2 className="relative mt-5 max-w-2xl text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                {ar
                  ? "عندك مشكلة تستحق الحل؟"
                  : "Have a problem worth solving?"}
              </h2>

              <p className="relative mt-6 max-w-xl leading-7 text-white/45">
                {ar
                  ? "احكيلنا عن المشكلة، والهدف اللي عايز توصله. هنبدأ من هناك."
                  : "Tell us what is getting in the way and what you want to achieve. We'll start there."}
              </p>

              <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:sysout.eg@gmail.com"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#05070b] transition hover:bg-[#c9f8ff]"
                >
                  <Mail size={16} />
                  {ar ? "راسلنا" : "Email Us"}
                  <ArrowUpRight
                    size={14}
                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="https://wa.me/201557180804"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#8defff]/30 hover:bg-[#8defff]/5"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.07] bg-black/20 p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-16">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/25">
                {ar ? "بيانات التواصل" : "Contact Details"}
              </p>

              <div className="mt-10 space-y-7">
                <ContactItem
                  icon={Mail}
                  label="Email"
                  value="sysout.eg@gmail.com"
                  href="mailto:sysout.eg@gmail.com"
                />

                <ContactItem
                  icon={MessageCircle}
                  label="WhatsApp"
                  value="+20 155 718 0804"
                  href="https://wa.me/201557180804"
                />

                <ContactItem
                  icon={MapPin}
                  label={ar ? "الموقع" : "Location"}
                  value={
                    ar
                      ? "الفيوم، مصر — نعمل مع الشركات في مصر والمنطقة"
                      : "Fayoum, Egypt — Working with businesses across Egypt & the region"
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
        <Icon size={17} strokeWidth={1.5} className="text-[#8defff]" />
      </div>

      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
          {label}
        </p>

        <p className="mt-2 text-sm leading-6 text-white/60">
          {value}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="block transition hover:opacity-80"
    >
      {content}
    </a>
  ) : (
    content
  );
}

