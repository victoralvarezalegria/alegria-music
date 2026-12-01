import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

// "Study With Me" landing (2026-12-01): his photo full-bleed behind, two choices
// side by side. Left: English, the free on-demand masterclass (/watch).
// Right: Spanish, the live masterclass Músicos del 1% (/musicos-del-1).

export const metadata: Metadata = {
  title: "Study With Me | Víctor Álvarez Alegría",
  description:
    "Choose your language: the free 1% Method masterclass in English, or Músicos del 1%, the live masterclass in Spanish.",
  alternates: { canonical: "/study" },
};

const choices = [
  {
    href: "/watch",
    lang: "English",
    flag: "🇬🇧",
    title: "The 1% Method",
    line: "Free masterclass. Watch it now, whenever you want.",
    cta: "Watch the masterclass",
  },
  {
    href: "/musicos-del-1",
    lang: "Español",
    flag: "🇪🇸",
    title: "Músicos del 1%",
    line: "Masterclass gratuita en directo. Reserva tu plaza.",
    cta: "Reservar mi plaza",
  },
];

export default function StudyPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="/images/victor-hero.jpg"
          alt="Víctor Álvarez Alegría playing the trombone on stage"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-background to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-16">
          <p
            className="text-center text-xs tracking-[0.3em] uppercase text-primary mb-4"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Study With Me · Estudia Conmigo
          </p>
          <h1
            className="text-center text-4xl md:text-6xl font-light text-foreground mb-12 md:mb-16"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Choose your language <span className="italic text-foreground/70">· Elige tu idioma</span>
          </h1>

          <div className="grid md:grid-cols-2 gap-5 md:gap-8">
            {choices.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col items-center text-center gap-4 px-8 py-12 md:py-16 rounded-sm border border-foreground/15 bg-background/55 backdrop-blur-sm hover:border-primary hover:bg-background/75 transition-colors"
              >
                <span className="text-4xl leading-none">{c.flag}</span>
                <span
                  className="text-xs tracking-[0.3em] uppercase text-muted-foreground"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {c.lang}
                </span>
                <span
                  className="text-3xl md:text-5xl font-light text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {c.title}
                </span>
                <span className="text-sm text-muted-foreground max-w-xs" style={{ fontFamily: "var(--font-body)" }}>
                  {c.line}
                </span>
                <span className="mt-3 inline-block px-7 py-3 bg-primary text-primary-foreground text-xs tracking-widest uppercase font-medium rounded-sm group-hover:bg-primary/90 transition-colors">
                  {c.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
