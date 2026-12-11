import type { Metadata } from "next";
import Header from "@/components/Header";
import { Metronome } from "./Metronome";

// Metrónomo Alegría (2026-12-11): a minimal metronome where every step of the bar
// can be set to accent, normal, soft or silent. Any meter (1-12 beats), any
// subdivision (1-4 per beat), so 3/4 in sixteenths is 12 steps he can shape
// by hand: off-beats, only beat 1, etc. Spanish or English from the site's
// language switcher; the name stays "Metrónomo Alegría" in both.

export const metadata: Metadata = {
  title: "Metrónomo Alegría | Víctor Álvarez Alegría",
  description:
    "A free, minimal metronome by trombonist Víctor Alegría. Any time signature, any subdivision, and you choose which clicks sound.",
  alternates: { canonical: "/metronomo" },
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Metronome />
      </main>
    </>
  );
}
