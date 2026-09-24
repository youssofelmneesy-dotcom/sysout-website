import { ArrowUpRight, Instagram, Linkedin, Facebook } from "lucide-react";
import type { Language } from "../pages/MainSite";
import { Link } from "react-router";

export default function Footer({ language }: { language: Language }) {
  const ar = language === "ar";

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_.6fr_.6fr]">
          <div>
            <a
              href="#top"
              className="text-2xl font-bold tracking-[-0.04em] text-white"
            >
              SYS{" "}
              <span className="bg-gradient-to-r from-[#dce5eb] to-[#8defff] bg-clip-text text-transparent">
                OUT
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/35">
              {ar
                ? "شريك في نمو الأعمال والتكنولوجيا. نبدأ من المشكلة ونبني للنتيجة."
                : "A Business Growth & Technology Partner. We start with the problem and build for the outcome."}
            </p>

            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/20">
              SYS inside. OUT behind.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
              {ar ? "استكشف" : "Explore"}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <FooterLink href="/#about">
                {ar ? "عن SYS OUT" : "About"}
              </FooterLink>

              <FooterLink href="/#services">
                {ar ? "ماذا نقدم" : "What We Do"}
              </FooterLink>

              <FooterLink href="/#process">
                {ar ? "كيف نعمل" : "How We Work"}
              </FooterLink>

              <FooterLink href="/#work">
                {ar ? "أعمالنا" : "Selected Work"}
              </FooterLink>

              <FooterLink href="/#team">
                {ar ? "الفريق" : "Team"}
              </FooterLink>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
              {ar ? "المزيد" : "More"}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <FooterLink href="/faq">
                FAQ
              </FooterLink>

              <FooterLink href="/privacy-policy">
                {ar ? "الخصوصية" : "Privacy Policy"}
              </FooterLink>

              <FooterLink href="/terms-of-service">
                {ar ? "الشروط" : "Terms of Service"}
              </FooterLink>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/[0.06] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} SYS OUT.{" "}
            {ar ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>

          <div className="flex items-center gap-2">
            <SocialLink
              href="https://www.instagram.com/sysout_eg/"
              label="Instagram"
            >
              <Instagram size={15} />
            </SocialLink>

            <SocialLink
              href="https://www.linkedin.com/company/sysout-tech"
              label="LinkedIn"
            >
              <Linkedin size={15} />
            </SocialLink>

            <SocialLink
              href="https://www.facebook.com/profile.php?id=61593868623481&mibextid=wwXIfr"
              label="Facebook"
            >
              <Facebook size={15} />
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isInternalPage = href.startsWith("/");

  if (isInternalPage) {
    return (
      <Link
        to={href}
        className="group flex w-fit items-center gap-1 text-sm text-white/40 transition hover:text-white"
      >
        {children}

        <ArrowUpRight
          size={12}
          className="opacity-0 transition group-hover:opacity-60"
        />
      </Link>
    );
  }

  return (
    <a
      href={href}
      className="group flex w-fit items-center gap-1 text-sm text-white/40 transition hover:text-white"
    >
      {children}

      <ArrowUpRight
        size={12}
        className="opacity-0 transition group-hover:opacity-60"
      />
    </a>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-white/35 transition hover:border-[#8defff]/25 hover:bg-[#8defff]/5 hover:text-[#8defff]"
    >
      {children}
    </a>
  );
}

