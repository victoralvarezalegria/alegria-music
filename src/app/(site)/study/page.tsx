import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

// "Study With Me" (2026-12-01): minimal language choice. His photo behind, a
// 1.5 s fade-in, one line on top, the UK flag on the left (/watch) and the
// Spanish flag on the right (/musicos-del-1). The detail lives on those pages.
// Flags are inline SVG, not emoji: Windows shows emoji flags as letters.

export const metadata: Metadata = {
  title: "Study With Me | Víctor Álvarez Alegría",
  description: "Choose your language · Elige tu idioma",
  alternates: { canonical: "/study" },
};

const css = `
@keyframes studyFade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes studyBg { from { opacity: 0; } to { opacity: 1; } }
.study-bg { animation: studyBg 1.5s ease both; }
.study-in { animation: studyFade 1.5s ease both; }
.study-in.d2 { animation-delay: 0.25s; }
@media (prefers-reduced-motion: reduce) { .study-bg, .study-in { animation: none; } }
`;

function UkFlag() {
  return (
    <svg viewBox="0 0 60 30" className="w-full h-full" aria-hidden="true">
      <clipPath id="uk-s"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <clipPath id="uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <g clipPath="url(#uk-s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function EsFlag() {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
      <rect width="60" height="30" fill="#AA151B" />
      <rect y="7.5" width="60" height="15" fill="#F1BF00" />
    </svg>
  );
}

const choices = [
  { href: "/masterclass-live", label: "English", Flag: UkFlag },
  { href: "/musicos-del-1", label: "Español", Flag: EsFlag },
];

export default function StudyPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Header />
      <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="study-bg absolute inset-0">
          <Image
            src="/images/victor-hero.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
          <h1
            className="study-in text-3xl md:text-5xl font-light text-foreground mb-14 md:mb-20"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Choose your language <span className="italic text-foreground/60">· Elige tu idioma</span>
          </h1>

          <div className="study-in d2 flex justify-center gap-10 sm:gap-20 md:gap-32">
            {choices.map(({ href, label, Flag }) => (
              <Link key={href} href={href} className="group flex flex-col items-center gap-5" aria-label={label}>
                <span className="block w-32 h-[64px] sm:w-44 sm:h-[88px] md:w-56 md:h-[112px] rounded-sm overflow-hidden ring-1 ring-foreground/20 shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:ring-primary">
                  <Flag />
                </span>
                <span
                  className="text-xs md:text-sm tracking-[0.3em] uppercase text-foreground/80 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
