"use client";

import { useEffect, useRef, useState } from "react";

// Background video: his masterclasses around the world, no sound.
// Source and edit script: ~/Desktop/Portada web masterclasses/_render/hero.py
// Every shot lasts SHOT seconds, in this order. City names stay the same in every language.
const SHOT = 80 / 30;
const PLACES = [
  "Cali",
  "Hong Kong",
  "Valencia",
  "Medellín",
  "Żywiec",
  "Mazatlán",
  "Povoletto",
  "Santa Fe",
  "Cali",
  "Ciudad de México",
  "Valencia",
  "Medellín",
  "Mazatlán",
  "Povoletto",
];

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [place, setPlace] = useState(PLACES[0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write the muted attribute, and browsers only autoplay muted video.
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});

    let frame = 0;
    const tick = () => {
      const shot = Math.floor((video.currentTime + 0.02) / SHOT);
      setPlace(PLACES[Math.min(shot, PLACES.length - 1)]);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    // Phone: the whole 16:9 picture under the menu, darker, its edges melting into the
    // background color; the photo below (Hero) rises over that fade, so there is no gap.
    // From md up: full screen.
    <section className="relative w-full overflow-hidden bg-background pt-14 md:p-0 md:h-screen">
      <div className="relative w-full aspect-video md:aspect-auto md:h-full">
      <video
        ref={videoRef}
        className="hero-video absolute inset-0 w-full h-full object-cover"
        poster="/videos/hero/masterclasses-hero-v2.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/hero/masterclasses-hero-v2-720.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero/masterclasses-hero-v2.mp4" type="video/mp4" />
      </video>

      {/* Only behind the menu, so it stays readable on bright shots */}
      <div className="hidden md:block absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-black/80 via-black/45 to-transparent" />

      {/* Light veil: the video stays bright, the white logo stays readable */}
      <div className="hidden md:block absolute inset-0 bg-black/25" />

      {/* Long fade, so the video melts into the color of the next section */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-background via-background/70 to-transparent" />

      {/* Logo centered, always visible; fades in after 1s over 2s */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/victor-protrait-blanco.jpg"
          alt="Víctor Álvarez Alegría"
          className="hero-logo drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] w-[190px] md:w-[480px] lg:w-[600px] max-w-[80vw] object-contain"
        />
      </div>
      </div>

      <p
        className="absolute z-20 bottom-3 left-0 right-0 text-center md:text-left md:right-auto md:bottom-8 md:left-10 text-[11px] md:text-sm tracking-[0.3em] uppercase text-white"
        style={{ fontFamily: "var(--font-body)", textShadow: "0 1px 10px rgba(0,0,0,0.9)" }}
      >
        Masterclass · {place}
      </p>

      <style>{`
        @media (max-width: 767px) {
          .hero-video {
            filter: brightness(0.62);
            -webkit-mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 58%, transparent);
            mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 58%, transparent);
          }
        }
        .hero-logo { opacity: 0; animation: heroLogo 2s ease-in 1s forwards; }
        @keyframes heroLogo { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </section>
  );
}
