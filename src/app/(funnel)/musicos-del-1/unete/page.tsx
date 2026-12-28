import type { Metadata } from "next";

// DRAFT (2026-12-07, prices in USD from his US LLC): sales page for the "Músicos del 1%" Skool community, to replace
// /musicos-del-1 after the free masterclass of Wed 9 Dec 2026. Structure modelled on
// trumpetcoderubensimeo.com (hero, what you learn, student area, founder quote, social
// proof, price), written in Victor's own words and design system. Spanish on purpose.
// Payment: one-off payment inside Skool (he chose it 2026-12-07); buttons go to the Skool group.
// Not indexed while it is a draft.

export const metadata: Metadata = {
  title: "Únete a Músicos del 1% · Víctor Alegría",
  description: "La comunidad de Víctor Alegría para músicos de metal: registro agudo, estudio eficaz y confianza en el escenario. Un año de acceso.",
  robots: { index: false, follow: false },
};

const css = `/* Victor's design system, measured from alegriamusic.net (2026-10-24):
   bg #1a1d24 / card #22262f / raised #2a2e38 / line #2e3340 / text #e8e8e8 / muted #8a8f9a,
   one accent #FF6B35. Cormorant Garamond (light, italic second line) for display,
   Space Grotesk for everything else. Buttons: square 0.3rem corners, uppercase, tracked.
   Finish borrowed from the /waitlist page: polaroid photo print, glowing CTA. */
:root {
    --bg: #1a1d24;
    --bg-deep: #15171c;
    --card: #22262f;
    --raised: #2a2e38;
    --line: #2e3340;
    --ink: #e8e8e8;
    --muted: #8a8f9a;
    --accent: #FF6B35;
    --accent-dark: #E85A26;
    --serif: "Cormorant Garamond", Georgia, serif;
    --sans: "Space Grotesk", Helvetica, Arial, sans-serif;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
    font-family: var(--sans); background: var(--bg); color: var(--ink);
    -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
img { display: block; max-width: 100%; }

/* === HEADER (the site's wordmark, no nav: this is a funnel page) === */
.bar {
    position: absolute; top: 0; left: 0; right: 0; z-index: 3;
    display: flex; align-items: center; gap: 12px;
    max-width: 1200px; margin: 0 auto; padding: 22px 32px;
}
.bar img { width: 26px; height: auto; }
.bar span {
    font-size: 12px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink);
}

/* === HERO (dark orchestra photo under a heavy veil, like the home page) === */
.hero { position: relative; isolation: isolate; overflow: hidden; padding: 132px 24px 72px; text-align: center; }
.hero-bg {
    position: absolute; inset: 0; z-index: -2;
    background: url(/images/victor-orchestra.jpg) center 30% / cover no-repeat;
    opacity: 0.22; filter: grayscale(0.25);
    animation: drift 24s ease-in-out infinite alternate;
}
.hero::after {
    content: ""; position: absolute; inset: 0; z-index: -1;
    background:
        radial-gradient(60% 55% at 50% 38%, rgba(255,107,53,0.08), transparent 70%),
        linear-gradient(180deg, rgba(26,29,36,0.55) 0%, rgba(26,29,36,0.82) 60%, var(--bg) 100%);
}
@keyframes drift { from { transform: scale(1.04); } to { transform: scale(1.12) translateY(-1.5%); } }
.eyebrow {
    color: var(--accent); font-weight: 500; font-size: 12px; letter-spacing: 0.22em;
    text-transform: uppercase; margin-bottom: 26px;
}
h1 {
    font-family: var(--serif); font-weight: 300; font-size: 64px; line-height: 1.06;
    letter-spacing: -0.01em; color: #fff; max-width: 980px; margin: 0 auto; text-wrap: balance;
}
h1 .h1b {
    display: block; font-style: italic; font-weight: 300; font-size: 44px;
    margin-top: 14px; color: var(--ink);
}
.rule { width: 48px; height: 1px; background: var(--accent); margin: 30px auto 0; }

/* === SCARCITY (cupos limitados, no replay) === */
.scarce { margin: 40px auto 0; max-width: 760px; text-align: center; }
.scarce .big {
    font-family: var(--sans); font-weight: 700; font-size: 40px; line-height: 1.1;
    letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent);
}
.scarce .small { margin-top: 12px; font-size: 19px; line-height: 1.45; color: #fff; }
.scarce .small b { color: #fff; font-weight: 700; }
.scarce + .cta { margin-top: 26px; }
@media (max-width: 640px) {
    .scarce { margin-top: 30px; }
    .scarce .big { font-size: 28px; }
    .scarce .small { font-size: 16px; }
}

/* === CTA (site button + waitlist glow) === */
.cta {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    margin-top: 34px; padding: 21px 42px; min-height: 60px;
    background: var(--accent); color: #fff; text-decoration: none;
    font-family: var(--sans); font-weight: 600; font-size: 15px; letter-spacing: 0.12em; text-transform: uppercase;
    border-radius: 0.3rem;
    box-shadow: 0 0 0 0 rgba(255,107,53,0.45), 0 18px 40px -14px rgba(255,107,53,0.7);
    transition: background 0.2s ease, transform 0.2s ease;
    animation: glow 2.8s ease-in-out infinite;
}
.cta:hover { background: var(--accent-dark); transform: translateY(-2px); }
.cta:active { transform: translateY(1px); }
.cta:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
@keyframes glow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,107,53,0.40), 0 18px 40px -14px rgba(255,107,53,0.7); }
    50% { box-shadow: 0 0 0 10px rgba(255,107,53,0), 0 18px 48px -12px rgba(255,107,53,0.9); }
}

/* === PROOF UNDER THE BUTTON (Timo's FB funnel stack: avatars, stars, one line, all centered) ===
   Faces are trombonists from Victor's Medellín masterclass (public/images/students). */
.cta-social { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-top: 24px; }
.avatar-stack { display: flex; align-items: center; justify-content: center; }
.avatar-stack .av {
    width: 52px; height: 52px; border-radius: 50%; margin-left: -14px; flex: 0 0 auto;
    border: 3px solid var(--bg); box-shadow: 0 0 0 2px rgba(255,255,255,0.45);
    background: var(--card) center / cover no-repeat;
}
.avatar-stack .av:first-child { margin-left: 0; }
.stars { color: var(--accent); font-size: 18px; letter-spacing: 3px; line-height: 1; }
.proof-line { font-size: 14px; font-weight: 500; color: var(--ink); letter-spacing: 0.02em; }

/* === THREE PRINTS: masterclass, Victor, Helsinki === */
.prints {
    position: relative; max-width: 1040px; margin: 0 auto; padding: 56px 32px 0;
    display: flex; justify-content: center; align-items: flex-end;
}
.print {
    background: #fdfcfa; padding: 12px 12px 0; border-radius: 3px; flex: 0 0 auto;
    box-shadow: 0 1px 2px rgba(0,0,0,0.25), 0 30px 60px -24px rgba(0,0,0,0.8);
}
.print img { width: 100%; object-fit: cover; }
.print figcaption {
    font-family: "Caveat", "Bradley Hand", cursive; font-weight: 600; font-size: 21px; color: #2a2b30;
    text-align: center; padding: 10px 8px 14px; line-height: 1.2;
}
.print.side { width: 300px; }
.print.side img { aspect-ratio: 4 / 3; }
.print.left { transform: rotate(-6deg) translate(10px, -6px); z-index: 1; }
.print.right { transform: rotate(5deg) translate(-10px, -14px); z-index: 1; }
.print.right img { aspect-ratio: 3 / 4; object-position: 50% 30%; }
.print.right { width: 230px; }
.print.main { width: 330px; transform: rotate(-1deg); z-index: 2; }
.print.main img { aspect-ratio: 4 / 5; object-position: 50% 20%; }
/* second row: conductors, orchestra, soloist */
.prints.row2 { padding-top: 34px; gap: 18px; flex-wrap: wrap; align-items: center; }
.print.small { width: 210px; }
.print.small img { aspect-ratio: 1 / 1; object-position: 50% 25%; }
.print.small.wide { width: 250px; }
.print.small.wide img { aspect-ratio: 4 / 3; object-position: 55% 50%; }
.print.tilt-l { transform: rotate(-3deg); }
.print.small { padding-bottom: 26px; }
.print.small.pos-r img { object-position: 85% 50%; }
.print.tilt-r { transform: rotate(3deg) translateY(8px); }

/* === TALKING POINTS: Timo's FB funnel learn rows (animation beside each point, alternating) ===
   Animations: HyperFrames loops from output/watch-point-loops, rendered to /videos/watch. */
.points { max-width: 1100px; margin: 0 auto; padding: 96px 32px 0; }
.points > .lead { text-align: center; }
.points > .rule { margin: 18px auto 64px; }
.lead {
    font-weight: 500; font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent);
}
.learn-rows { display: flex; flex-direction: column; gap: 88px; }
.learn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.learn-row > * { min-width: 0; }
.learn-row:nth-child(even) .viz { order: 2; }
.viz {
    position: relative; aspect-ratio: 16 / 10; border-radius: 18px; overflow: hidden;
    background: var(--card); border: 1px solid var(--line);
    box-shadow: 0 30px 60px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,107,53,0.06);
}
.viz video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.learn-num { font-family: var(--serif); font-weight: 300; font-size: 56px; line-height: 1; color: var(--accent); margin-bottom: 18px; }
.benefit { font-size: 17px; line-height: 1.75; color: #b9bdc6; }
.benefit b { display: block; font-family: var(--serif); font-weight: 400; font-style: italic; font-size: 36px; line-height: 1.15; color: #fff; margin-bottom: 14px; }

/* === CLOSE === */
.close-cta { text-align: center; padding: 80px 24px 104px; }
.fire {
    font-family: var(--serif); font-weight: 300; font-style: italic; font-size: 36px; line-height: 1.25;
    color: #fff; text-wrap: balance;
}
.ctawrap .cta { margin-top: 28px; }
.nocost { font-size: 13px; color: var(--muted); margin-top: 18px; letter-spacing: 0.02em; }

/* === STATS BAND (the site's orange band, same three numbers) === */
.stats { background: var(--accent); }
.stats .in {
    max-width: 1120px; margin: 0 auto; padding: 44px 32px;
    display: grid; grid-template-columns: repeat(3, 1fr); text-align: center;
}
.stats b { display: block; font-family: var(--serif); font-weight: 300; font-size: 48px; line-height: 1; color: #fff; }
.stats span { display: block; margin-top: 10px; font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.82); }

/* === FOOTER === */
.footer { padding: 44px 24px 52px; background: var(--bg-deep); border-top: 1px solid var(--line); text-align: center; }
.footer .copy { font-size: 13px; color: var(--ink); margin-bottom: 12px; letter-spacing: 0.04em; }
.footer a { color: var(--accent); text-decoration: none; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; }
.footer a:hover { text-decoration: underline; }
.footer .links { margin-bottom: 20px; }
.footer .links span { color: var(--muted); margin: 0 10px; }
.disclaimer { max-width: 860px; margin: 0 auto; font-size: 11px; color: var(--muted); line-height: 1.7; }
.disclaimer p { margin-bottom: 8px; }

/* === POPUP === */
.overlay {
    position: fixed; inset: 0; background: rgba(10,11,14,0.78); backdrop-filter: blur(4px);
    display: none; align-items: center; justify-content: center; z-index: 100; padding: 20px;
}
.overlay.open { display: flex; }
.modal {
    background: var(--card); border: 1px solid var(--line); border-top: 2px solid var(--accent);
    border-radius: 0.3rem; max-width: 500px; width: 100%;
    padding: 44px 40px 34px; text-align: center; position: relative;
    box-shadow: 0 40px 90px -20px rgba(0,0,0,0.75);
}
.modal .close {
    position: absolute; top: 12px; right: 16px; font-size: 26px; color: var(--muted);
    background: none; border: none; cursor: pointer; line-height: 1;
}
.modal .close:hover { color: #fff; }
.modal h2 { font-family: var(--serif); font-weight: 300; font-size: 38px; margin-bottom: 12px; color: #fff; }
.modal .sub { font-size: 14px; color: var(--muted); line-height: 1.6; margin-bottom: 26px; }
.modal input {
    width: 100%; padding: 15px 16px; margin-bottom: 12px; font-size: 16px;
    border: 1px solid var(--line); border-radius: 0.3rem; font-family: inherit;
    background: var(--raised); color: var(--ink);
}
.modal input::placeholder { color: var(--muted); }
.modal input:focus { outline: none; border-color: var(--accent); }
.modal button[type=submit] {
    width: 100%; padding: 19px; margin-top: 4px; border: none; border-radius: 0.3rem; cursor: pointer;
    background: var(--accent); color: #fff; font-weight: 600; font-size: 15px; font-family: inherit;
    letter-spacing: 0.12em; text-transform: uppercase;
    box-shadow: 0 16px 34px -14px rgba(255,107,53,0.7);
    transition: background 0.2s ease;
}
.modal button[type=submit]:hover { background: var(--accent-dark); }
.modal .fine { font-size: 12px; color: var(--muted); margin-top: 14px; }
.formmsg { display: none; font-weight: 500; color: var(--accent); margin-top: 12px; font-size: 14px; }

/* === ENTRANCE (starts visible-safe: only runs when motion is allowed) === */
@media (prefers-reduced-motion: no-preference) {
    .rise { animation: rise 0.8s cubic-bezier(.2,.7,.2,1) both; }
    .d1 { animation-delay: 0.08s; } .d2 { animation-delay: 0.18s; } .d3 { animation-delay: 0.3s; } .d4 { animation-delay: 0.42s; }
}
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
    .hero-bg, .cta { animation: none; }
}

/* === MOBILE === */
@media (max-width: 860px) {
    .bar { padding: 18px 20px; }
    .hero { padding: 104px 20px 48px; }
    h1 { font-size: 40px; }
    h1 .h1b { font-size: 29px; }
    .eyebrow { font-size: 11px; letter-spacing: 0.18em; }
    .cta { font-size: 14px; padding: 19px 26px; letter-spacing: 0.1em; }
    .avatar-stack .av { width: 44px; height: 44px; margin-left: -12px; }
    .prints { padding: 40px 0 0; }
    .print.main { width: 184px; }
    .print.side { width: 140px; }
    .print.right { width: 104px; }
    .print figcaption { font-size: 14px; padding: 6px 3px 9px; }
    .print { padding: 6px 6px 0; }
    .print.side { padding-bottom: 18px; }
    .print.side figcaption { display: none; }
    .print.left { transform: rotate(-7deg) translate(38px, -4px); }
    .print.right { transform: rotate(6deg) translate(-38px, -10px); }
    .prints.row2 { padding: 26px 16px 0; gap: 12px; }
    .print.small, .print.small.wide { width: calc(50% - 10px); max-width: 170px; }
    .print.small.wide img { aspect-ratio: 1 / 1; }
    .points { padding: 64px 20px 0; }
    .learn-rows { gap: 56px; }
    .learn-row { grid-template-columns: 1fr; gap: 22px; }
    .learn-row:nth-child(even) .viz { order: 0; }
    .learn-num { font-size: 44px; margin-bottom: 10px; }
    .benefit b { font-size: 28px; }
    .close-cta { padding: 64px 20px 80px; }
    .fire { font-size: 28px; }
    .stats .in { grid-template-columns: 1fr; gap: 28px; padding: 40px 20px; }
    .stats b { font-size: 42px; }
    .modal { padding: 38px 24px 28px; }
    .modal h2 { font-size: 32px; }
}
@media (max-width: 380px) {
    .print.main { width: 168px; }
    .print.side { width: 128px; }
    .print.right { width: 96px; }
}
/* === Músicos del 1% (live, Spanish): date card + local-time line === */
.when {
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    width: fit-content; max-width: 100%; margin: 0 auto 30px; padding: 16px 26px; border: 1px solid var(--line);
    background: rgba(34, 38, 47, 0.78); border-radius: 0.3rem;
}
.when .day { font-family: var(--serif); font-size: clamp(24px, 4vw, 32px); font-weight: 400; color: var(--ink); line-height: 1.1; }
.when .day b { color: var(--accent); font-weight: 600; }
.when .local { font-size: 14px; color: var(--ink); letter-spacing: 0.02em; }
.when .local:empty { display: none; }
.zones { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 16px; font-size: 12.5px; color: var(--muted); letter-spacing: 0.03em; max-width: 520px; }
.zones span b { color: var(--ink); font-weight: 500; }
.live-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-right: 8px; vertical-align: middle; box-shadow: 0 0 0 0 rgba(255,107,53,0.6); animation: pulse 1.8s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(255,107,53,0.55); } 70% { box-shadow: 0 0 0 10px rgba(255,107,53,0); } 100% { box-shadow: 0 0 0 0 rgba(255,107,53,0); } }
@media (prefers-reduced-motion: reduce) { .live-dot { animation: none; } }
/* === Partner logos: same box, same size, all white === */
.partners { max-width: 1100px; margin: 0 auto; padding: 72px 24px 24px; text-align: center; }
.logo-grid { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 34px; }
.logo { width: 160px; height: 84px; display: flex; align-items: center; justify-content: center; padding: 14px 16px;
    border: 1px solid var(--line); border-radius: 0.3rem; background: rgba(34, 38, 47, 0.55); }
.logo img { max-height: 46px; max-width: 100%; width: auto; object-fit: contain; opacity: 0.85; }
.logo.tall { padding-top: 8px; padding-bottom: 8px; }
.logo.tall img { max-height: 68px; }
.logo.txt span { font-size: 11px; line-height: 1.35; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(232,232,232,0.82); font-weight: 500; }
@media (max-width: 520px) { .logo { width: calc(50% - 7px); } }
/* Logo hover: tile lifts, orange edge + glow, logo grows to full white */
.logo { transition: transform .35s cubic-bezier(.2,.7,.2,1), border-color .35s ease, box-shadow .35s ease, background .35s ease; }
.logo img { transition: transform .45s cubic-bezier(.2,.7,.2,1), opacity .35s ease; }
.logo:hover { transform: translateY(-6px); border-color: rgba(255,107,53,0.7); background: rgba(42,46,56,0.9);
    box-shadow: 0 18px 36px -16px rgba(0,0,0,0.8), 0 0 28px -6px rgba(255,107,53,0.45); }
.logo:hover img { transform: scale(1.1); opacity: 1; }
@media (prefers-reduced-motion: reduce) { .logo, .logo img { transition: none; } .logo:hover, .logo:hover img { transform: none; } }


/* === SCROLL REVEAL (slow fade-up as each block enters,).
   Only hidden when JS has run (html.js) and motion is allowed, so nothing is ever lost. === */
@media (prefers-reduced-motion: no-preference) {
    html.js .reveal { opacity: 0; transform: translateY(34px); transition: opacity 1.1s cubic-bezier(.2,.7,.2,1), transform 1.1s cubic-bezier(.2,.7,.2,1); }
    html.js .reveal.in { opacity: 1; transform: none; }
    html.js .learn-grid .reveal:nth-child(2), html.js .checks .reveal:nth-child(2) { transition-delay: .12s; }
    html.js .learn-grid .reveal:nth-child(3), html.js .checks .reveal:nth-child(3) { transition-delay: .24s; }
    html.js .learn-grid .reveal:nth-child(4), html.js .checks .reveal:nth-child(4) { transition-delay: .36s; }
    html.js .checks .reveal:nth-child(5) { transition-delay: .48s; }
    html.js .checks .reveal:nth-child(6) { transition-delay: .6s; }
    html.js .steps .reveal:nth-child(2) { transition-delay: .15s; }
    html.js .steps .reveal:nth-child(3) { transition-delay: .3s; }
    html.js .photo.reveal { transform: translateY(40px) scale(0.96); }
    html.js .photo.reveal.in { transform: none; }
    html.js .photo.reveal.in img { animation: kenburns 16s ease-in-out infinite alternate; }
}
@keyframes kenburns { from { transform: scale(1.02); } to { transform: scale(1.14) translate(2%, -1.5%); } }


/* === TESTIMONIALS: two slow left-to-right marquees (student cards, masterclass photos). Pause on hover. === */
.testis { padding: 96px 0 0; text-align: center; overflow: hidden; }
.testis > .lead { padding: 0 24px; }
.testis > .rule { margin: 18px auto 0; }
.testis h2 { font-family: var(--serif); font-weight: 300; font-size: 48px; line-height: 1.1; color: #fff; margin-top: 14px; padding: 0 24px; }
.testis h2 em { color: var(--accent); }
.marquee { margin-top: 48px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.marquee.mcs { margin-top: 18px; }
.track { display: flex; gap: 18px; width: max-content; padding: 6px 0; }
.track.slow { animation: ltr 90s linear infinite; }
.track.slower { animation: ltr 120s linear infinite; }
.marquee:hover .track { animation-play-state: paused; }
@keyframes ltr { from { transform: translateX(-50%); } to { transform: translateX(0); } }
.tcard { width: 300px; flex: 0 0 auto; text-align: left; background: var(--card); border: 1px solid var(--line); border-radius: 0.3rem; overflow: hidden; transition: border-color .3s ease, transform .3s ease; }
.tcard:hover { border-color: rgba(255,107,53,0.6); transform: translateY(-4px); }
.tphoto { height: 200px; background-size: cover; background-position: center; }
.tphoto.chat { background-position: left top; background-color: #0b141a; }
.tphoto.mono { display: flex; align-items: center; justify-content: center; background: radial-gradient(120% 120% at 30% 20%, rgba(255,107,53,0.35), var(--raised) 70%); }
.tphoto.mono span { font-family: var(--serif); font-weight: 300; font-size: 96px; color: #fff; line-height: 1; }
.tbody { padding: 18px 20px 22px; }
.tname { font-size: 15px; font-weight: 600; color: #fff; }
.tname span { font-weight: 400; color: var(--muted); }
.tres { margin-top: 8px; font-family: var(--serif); font-style: italic; font-size: 24px; line-height: 1.15; color: var(--accent); }
.tbody p { margin-top: 8px; font-size: 14px; line-height: 1.55; color: #b9bdc6; }
.mcph { width: 340px; height: 210px; flex: 0 0 auto; border-radius: 0.3rem; background-size: cover; background-position: center; border: 1px solid var(--line); }
@media (prefers-reduced-motion: reduce) { .track.slow, .track.slower { animation: none; } .marquee { overflow-x: auto; } }
@media (max-width: 860px) { .testis { padding-top: 72px; } .testis h2 { font-size: 34px; } .tcard { width: 250px; } .tphoto { height: 170px; } .mcph { width: 260px; height: 160px; } }

/* === DRAFT MARKERS: everything Victor still has to confirm (remove before going live) === */
.todo {
    display: inline; background: rgba(255,214,0,0.14); color: #ffd84d; border: 1px dashed #ffd84d;
    border-radius: 3px; padding: 1px 6px; font-size: 0.8em; font-family: var(--sans); font-style: normal; font-weight: 500;
    letter-spacing: 0; text-transform: none;
}
.draft-flag {
    position: fixed; left: 12px; bottom: 12px; z-index: 50; background: #ffd84d; color: #15171c;
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; padding: 7px 12px; border-radius: 3px;
}

/* === EARLY-BIRD STRIP + COUNTDOWN === */
.strip {
    position: relative; z-index: 4; background: var(--accent); color: #fff; text-align: center;
    padding: 10px 16px; font-size: 13px; font-weight: 500; letter-spacing: 0.06em;
}
.strip b { font-weight: 700; }
.countdown { display: flex; justify-content: center; gap: 10px; margin: 30px auto 0; }
.countdown div {
    min-width: 74px; padding: 12px 8px 10px; border: 1px solid var(--line); border-radius: 0.3rem;
    background: rgba(34, 38, 47, 0.78);
}
.countdown b { display: block; font-family: var(--serif); font-weight: 400; font-size: 36px; line-height: 1; color: #fff; }
.countdown span { display: block; margin-top: 6px; font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }
.countdown-label { margin-top: 12px; font-size: 13px; color: var(--muted); letter-spacing: 0.04em; }
.hero .sub { max-width: 680px; margin: 26px auto 0; font-size: 18px; line-height: 1.6; color: #c9ccd3; }

/* === GENERIC SECTION HEAD === */
.sec { max-width: 1100px; margin: 0 auto; padding: 96px 32px 0; }
.sec > .lead, .sec > h2 { text-align: center; }
.sec > .rule { margin: 18px auto 0; }
.sec h2 {
    font-family: var(--serif); font-weight: 300; font-size: 48px; line-height: 1.1; color: #fff;
    margin-top: 14px; text-wrap: balance;
}
.sec h2 em { color: var(--accent); }
.sec .intro { max-width: 700px; margin: 22px auto 0; text-align: center; font-size: 17px; line-height: 1.7; color: #b9bdc6; }

/* === WHAT YOU WILL LEARN: 2-column card grid === */
.learn-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 54px; }
.lcard {
    background: var(--card); border: 1px solid var(--line); border-radius: 0.3rem; padding: 30px 30px 28px;
    display: grid; grid-template-columns: 54px 1fr; gap: 18px; align-items: start;
}
.lcard .n { font-family: var(--serif); font-weight: 300; font-size: 42px; line-height: 1; color: var(--accent); }
.lcard h3 { font-family: var(--serif); font-weight: 400; font-style: italic; font-size: 27px; line-height: 1.15; color: #fff; margin-bottom: 10px; }
.lcard p { font-size: 15.5px; line-height: 1.7; color: #b9bdc6; }

/* === WHAT'S INSIDE: checklist beside a photo === */
.inside { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 56px; align-items: center; margin-top: 54px; }
.inside .photo {
    position: relative; border-radius: 0.3rem; overflow: hidden; border: 1px solid rgba(255,107,53,0.45);
    box-shadow: 0 0 0 6px rgba(255,107,53,0.06), 0 40px 80px -30px rgba(0,0,0,0.85), 0 0 80px -20px rgba(255,107,53,0.35);
}
.inside .photo::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, transparent 55%, rgba(21,23,28,0.85) 100%), radial-gradient(80% 60% at 30% 30%, rgba(255,107,53,0.12), transparent 70%);
}
.inside .photo img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 30%; }
.photo-tag {
    position: absolute; left: 20px; bottom: 18px; z-index: 1; font-size: 11px; font-weight: 600; letter-spacing: 0.2em;
    text-transform: uppercase; color: #fff; border-left: 2px solid var(--accent); padding-left: 10px;
}
.checks { list-style: none; display: flex; flex-direction: column; gap: 16px; }
.checks li { position: relative; padding-left: 36px; font-size: 16.5px; line-height: 1.6; color: #d4d7dd; }
.checks li::before {
    content: "✓"; position: absolute; left: 0; top: 1px; width: 24px; height: 24px; border-radius: 50%;
    background: rgba(255,107,53,0.14); color: var(--accent); font-size: 13px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
}
.checks li b { color: #fff; font-weight: 600; }

/* === FOUNDER QUOTE === */
.quote { max-width: 860px; margin: 0 auto; padding: 104px 32px 0; text-align: center; }
.quote blockquote {
    font-family: var(--serif); font-weight: 300; font-style: italic; font-size: 34px; line-height: 1.35; color: #fff;
    text-wrap: balance;
}
.quote blockquote::before { content: "“"; display: block; font-size: 90px; line-height: 0.6; color: var(--accent); margin-bottom: 14px; font-style: normal; }
.quote cite { display: block; margin-top: 26px; font-style: normal; font-size: 12px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); }

/* === BEFORE / AFTER === */
.ba { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 54px; }
.ba .col { border: 1px solid var(--line); border-radius: 0.3rem; padding: 30px; background: var(--card); }
.ba .col.after { border-color: rgba(255,107,53,0.5); background: linear-gradient(180deg, rgba(255,107,53,0.08), var(--card) 60%); }
.ba h3 { font-size: 12px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); margin-bottom: 18px; }
.ba .after h3 { color: var(--accent); }
.ba ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }
.ba li { font-size: 15.5px; line-height: 1.55; color: #b9bdc6; padding-left: 22px; position: relative; }
.ba .before li::before { content: "✕"; position: absolute; left: 0; color: #6b7080; }
.ba .after li { color: #e8e8e8; }
.ba .after li::before { content: "→"; position: absolute; left: 0; color: var(--accent); }

/* === PRICE CARD === */
.pricing { max-width: 1100px; margin: 0 auto; padding: 104px 32px 0; text-align: center; scroll-margin-top: 20px; }
.price-card {
    max-width: 560px; margin: 46px auto 0; text-align: center; position: relative;
    background: var(--card); border: 1px solid var(--line); border-top: 3px solid var(--accent);
    border-radius: 0.3rem; padding: 46px 40px 36px; box-shadow: 0 40px 90px -30px rgba(0,0,0,0.8);
}
.price-card .tag {
    position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
    background: var(--accent); color: #fff; font-size: 11px; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; padding: 7px 14px; border-radius: 3px; white-space: nowrap;
}
.price-card .plan { font-size: 12px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: var(--muted); }
.price-card .was { margin-top: 18px; font-size: 22px; color: var(--muted); text-decoration: line-through; text-decoration-color: var(--accent); }
.price-card .now { font-family: var(--serif); font-weight: 300; font-size: 92px; line-height: 1; color: #fff; margin-top: 4px; }
.price-card .now small.cur { font-family: var(--serif); font-size: 44px; color: #fff; margin: 0 4px 0 0; vertical-align: 0.9em; }
.price-card .now small { font-family: var(--sans); font-size: 18px; color: var(--muted); font-weight: 400; margin-left: 4px; }
.price-card .per { margin-top: 10px; font-size: 14px; color: #c9ccd3; }
.price-card .save { display: inline-block; margin-top: 14px; font-size: 13px; font-weight: 600; color: var(--accent); letter-spacing: 0.04em; }
.price-card .checks { margin: 30px 0 4px; text-align: left; gap: 12px; }
.price-card .checks li { font-size: 15px; }
.price-card .cta { width: 100%; margin-top: 28px; }
.price-card .secure { margin-top: 16px; font-size: 12.5px; color: var(--muted); line-height: 1.6; }
.price-card .after-note { margin-top: 10px; font-size: 13px; color: #c9ccd3; }
.price-card.ended .tag { background: var(--raised); }

/* === HOW TO GET IN: 3 steps === */
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 54px; counter-reset: s; }
.step { border: 1px solid var(--line); border-radius: 0.3rem; padding: 30px 26px; background: var(--card); text-align: left; }
.step::before {
    counter-increment: s; content: counter(s); display: flex; align-items: center; justify-content: center;
    width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--accent); color: var(--accent);
    font-family: var(--serif); font-size: 22px; margin-bottom: 18px;
}
.step h3 { font-family: var(--serif); font-weight: 400; font-style: italic; font-size: 25px; color: #fff; margin-bottom: 8px; }
.step p { font-size: 15px; line-height: 1.65; color: #b9bdc6; }

/* === FAQ === */
.faq { max-width: 820px; margin: 54px auto 0; display: flex; flex-direction: column; gap: 10px; }
.faq details { border: 1px solid var(--line); border-radius: 0.3rem; background: var(--card); }
.faq summary {
    cursor: pointer; list-style: none; padding: 20px 56px 20px 24px; position: relative;
    font-size: 16.5px; font-weight: 500; color: #fff;
}
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: "+"; position: absolute; right: 24px; top: 50%; transform: translateY(-50%); font-size: 24px; color: var(--accent); font-weight: 300; }
.faq details[open] summary::after { content: "–"; }
.faq details p { padding: 0 24px 22px; font-size: 15.5px; line-height: 1.7; color: #b9bdc6; }

@media (max-width: 860px) {
    .sec, .pricing { padding: 72px 20px 0; }
    .sec h2 { font-size: 34px; }
    .hero .sub { font-size: 16px; }
    .learn-grid, .ba, .steps, .inside { grid-template-columns: 1fr; }
    .inside { gap: 30px; }
    .inside .photo img { aspect-ratio: 4 / 3; }
    .lcard { grid-template-columns: 1fr; gap: 8px; padding: 24px 22px; }
    .quote { padding: 80px 22px 0; }
    .quote blockquote { font-size: 25px; }
    .price-card { padding: 42px 22px 30px; }
    .price-card .now { font-size: 72px; }
    .countdown div { min-width: 62px; }
    .countdown b { font-size: 28px; }
}

/* Currency conversion under the price card (2026-12-10). */
.fx { max-width: 1000px; margin: 46px auto 0; text-align: center; }
.fx-h { font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent); }
.fxgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px; }
.fxgrid[hidden] { display: none; }
.fxtile { border: 1px solid var(--line); background: var(--card); border-radius: 6px; padding: 12px 14px; text-align: left; }
.fxc { font-size: 13px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fxv { font-family: var(--serif); font-size: 26px; color: #fff; margin-top: 2px; white-space: nowrap; }
.fxnote { margin-top: 16px; font-size: 13px; color: var(--muted); line-height: 1.5; }
@media (max-width: 760px) { .fxgrid { grid-template-columns: repeat(2, 1fr); } .fxv { font-size: 21px; } .fxc { font-size: 12px; } }

/* Replay of the 9 Dec masterclass, behind an email gate (2026-12-10). */
.replay-box { position: relative; max-width: 960px; margin: 44px auto 0; border-radius: 6px; overflow: hidden;
    border: 1px solid var(--line); background: #000; box-shadow: 0 30px 80px rgba(0,0,0,.45); aspect-ratio: 16 / 10.4; }
.replay-poster { all: unset; cursor: pointer; position: absolute; inset: 0; display: block; }
.replay-poster img { width: 100%; height: 100%; object-fit: cover; opacity: .72; transition: opacity .3s, transform .6s; }
.replay-poster:hover img { opacity: .9; transform: scale(1.015); }
.replay-poster:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.replay-poster .play { position: absolute; left: 50%; top: 50%; width: 92px; height: 92px; margin: -46px 0 0 -46px; border-radius: 50%;
    background: var(--accent); box-shadow: 0 0 0 10px rgba(255,107,53,.22), 0 12px 40px rgba(255,107,53,.45); transition: transform .25s; }
.replay-poster .play::after { content: ""; position: absolute; left: 37px; top: 28px; border-style: solid; border-width: 18px 0 18px 28px; border-color: transparent transparent transparent #fff; }
.replay-poster:hover .play { transform: scale(1.07); }
.replay-poster .replay-tag { position: absolute; left: 18px; bottom: 16px; padding: 7px 12px; border-radius: 3px; background: rgba(0,0,0,.6);
    font: 600 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--ink); }
.replay-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; }
.replay-cta { text-align: center; margin-top: 30px; }
.replay-note { margin-top: 14px; font-size: 14px; color: var(--muted); }
.hero-replay { display: inline-block; margin-top: 18px; font-size: 15px; color: var(--muted); text-decoration: underline; text-underline-offset: 4px; }
.hero-replay:hover { color: var(--ink); }
.gate { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px;
    background: rgba(10,11,14,.78); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.gate[hidden] { display: none; }
.gate-card { position: relative; width: 100%; max-width: 460px; padding: 44px 34px 30px; border-radius: 8px; background: var(--card);
    border: 1px solid var(--line); text-align: center; box-shadow: 0 40px 100px rgba(0,0,0,.6); }
.gate-card h3 { font: 400 36px/1.1 var(--serif); margin-top: 14px; }
.gate-card p { color: var(--muted); font-size: 15px; line-height: 1.5; margin-top: 12px; }
.gate-card input { display: block; width: 100%; margin-top: 22px; padding: 16px 16px; border-radius: 4px; border: 1px solid var(--line);
    background: var(--bg-deep); color: var(--ink); font: 400 16px var(--sans); }
.gate-card input:focus { outline: none; border-color: var(--accent); }
.gate-card .cta { width: 100%; margin-top: 14px; border: 0; cursor: pointer; font-family: var(--sans); }
.gate-card .cta[disabled] { opacity: .6; cursor: wait; }
.gate-err { min-height: 1.2em; color: #ff8a65 !important; font-size: 14px !important; }
.gate-legal { font-size: 12px !important; margin-top: 6px !important; }
.gate-legal a { color: var(--muted); }
.gate-x { all: unset; cursor: pointer; position: absolute; top: 10px; right: 14px; font-size: 28px; line-height: 1; color: var(--muted); padding: 6px; }
.gate-x:hover { color: var(--ink); }
@media (max-width: 640px) { .replay-poster .play { width: 72px; height: 72px; margin: -36px 0 0 -36px; }
    .replay-poster .play::after { left: 29px; top: 22px; border-width: 14px 0 14px 22px; } .gate-card h3 { font-size: 30px; }
    .replay-poster .replay-tag { left: 10px; bottom: 10px; font-size: 10px; padding: 5px 8px; } }
/* Bonus for the first 3 members (was 5 until 2026-12-15): 4 private lessons over the year, one every 3 months. */
.bonus { margin: 30px 0 0; padding: 22px 22px 20px; border: 1px dashed rgba(255,107,53,0.75); border-radius: 0.3rem;
    background: linear-gradient(180deg, rgba(255,107,53,0.12), rgba(255,107,53,0.03)); text-align: left; }
.bonus .bh { font-size: 11px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); }
.bonus .bt { margin-top: 8px; font-family: var(--serif); font-size: 27px; line-height: 1.15; color: #fff; }
.bonus p { margin-top: 10px; font-size: 14.5px; line-height: 1.6; color: #c9ccd3; }
.bonus p s { color: var(--muted); text-decoration-color: var(--accent); }
.bonus p b { color: #fff; }
.hero-bonus { display: inline-block; margin: 22px auto 0; padding: 9px 16px; border: 1px solid rgba(255,107,53,0.6); border-radius: 0.3rem;
    background: rgba(255,107,53,0.1); font-size: 15px; color: #fff; }
.hero-bonus b { color: var(--accent); }
.seats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 16px; }
.seat { padding: 10px 6px; border: 1px solid var(--line); border-radius: 0.3rem; text-align: center; font-size: 13px; color: var(--muted); background: rgba(21,23,28,0.5); }
.seat.free { border-color: var(--accent); background: var(--accent); color: #fff; font-weight: 700; }
`;

/* ===================== PRICES AND LINKS: edit only here ===================== */
const SHOW_PRICE: boolean = false;        // Víctor, 28 dic 2026: ninguna cifra en la página; el precio se ve en Skool. true = vuelve todo.
const PRICE_FULL = 750;          // USD / año (precio normal, se muestra tachado)
const PRICE_EARLY = 550;         // USD / año, precio de entrada anticipada
const EARLY_DEADLINE_UTC = "2027-01-07T15:00:00Z"; // jueves 7 ene, 48 h después de la masterclass (16:00 España, 09:00 México). Vacío = sin fecha ni cuenta atrás.
const BONUS_LEFT: number = 0;            // clases 1 a 1 gratis: retiradas por Víctor el 28 dic 2026 (había 3 plazas, quedaba 1). 0 = la oferta no sale en ninguna parte.
const BONUS_TOTAL = 3;
const SKOOL_URL = "https://www.skool.com/musicos-del-1-6444"; // pago único en Skool: pagan y entran solos
const STRIPE_EARLY = SKOOL_URL;
const STRIPE_FULL = SKOOL_URL;
/* Price in every Spanish-speaking currency. Official rates of 8 Dec 2026 (open.er-api.com),
   the same ones as the masterclass deck. XAF is pegged to EUR (655.957). Rounded to 3 significant figures. */
const FX: [string, string, number, string][] = [
  ["🇪🇸", "España", 0.920296, "€"], ["🇲🇽", "México", 19.820817, "MXN"], ["🇦🇷", "Argentina", 1619.0835, "ARS"],
  ["🇨🇴", "Colombia", 3498.011862, "COP"], ["🇨🇱", "Chile", 1032.413788, "CLP"], ["🇵🇪", "Perú", 3.472291, "PEN"],
  ["🇺🇾", "Uruguay", 40.944041, "UYU"], ["🇧🇴", "Bolivia", 12.00958, "BOB"], ["🇵🇾", "Paraguay", 6316.756423, "PYG"],
  ["🇻🇪", "Venezuela", 936.9604, "VES"], ["🇬🇹", "Guatemala", 7.644845, "GTQ"], ["🇭🇳", "Honduras", 26.844301, "HNL"],
  ["🇳🇮", "Nicaragua", 36.751877, "NIO"], ["🇨🇷", "Costa Rica", 442.792206, "CRC"], ["🇩🇴", "R. Dominicana", 61.314584, "DOP"],
  ["🇵🇷", "Puerto Rico", 1, "USD"], ["🇪🇨 🇸🇻 🇵🇦", "Ecuador · El Salvador · Panamá", 1, "USD"], ["🇬🇶", "Guinea Ecuatorial", 603.67, "XAF"],
];
function fxFmt(x: number): string {
  if (x >= 1000) { const p = 10 ** (Math.floor(Math.log10(x)) - 2); x = Math.round(x / p) * p; } else x = Math.round(x);
  return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function fxGrid(usd: number): string {
  return FX.map(([flag, name, rate, cur]) =>
    `<div class="fxtile"><div class="fxc"><span aria-hidden="true">${flag}</span> ${name}</div><div class="fxv">${fxFmt(usd * rate)} ${cur}</div></div>`).join("");
}
const REPLAY_VIDEO = "https://www.loom.com/embed/280c49b95d9a40dd9ed082dd78899392?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true&autoplay=1"; // Loom (the Vercel Blob store was suspended)
const REPLAY_POSTER = "/images/musicos-replay-cover.jpg";

const bonusLeftText = BONUS_LEFT === 1 ? "Queda 1 sola plaza" : `Quedan ${BONUS_LEFT} plazas`;
const bonusStrip = BONUS_LEFT > 0 ? `<div class="strip"><b>${bonusLeftText}</b> con clases 1 a 1 conmigo incluidas</div>` : "";
const bonusHero = BONUS_LEFT > 0 ? `<div class="hero-bonus rise d4">Solo las 3 primeras personas reciben 4 clases 1 a 1 conmigo. <b>${bonusLeftText}.</b></div><br>` : "";
const bonusCard = BONUS_LEFT > 0 ? `<div class="bonus">
            <div class="bh">Solo para las 3 primeras personas</div>
            <div class="bt">4 clases 1 a 1 conmigo, gratis</div>
            <p>Una clase individual cada tres meses durante los 12 meses del programa. ${SHOW_PRICE ? "Mis clases cuestan $200 cada una: son <s>$800</s> <b>totalmente gratis</b>." : "Para ti, <b>totalmente gratis</b>."}</p>
            <div class="seats" role="img" aria-label="${bonusLeftText} de ${BONUS_TOTAL}">${Array.from({ length: BONUS_TOTAL }, (_, i) =>
              i < BONUS_TOTAL - BONUS_LEFT ? `<div class="seat">Ocupada</div>` : `<div class="seat free">Libre</div>`).join("")}</div>
        </div>` : "";
const bonusFaq = BONUS_LEFT > 0 ? `<details><summary>¿Cómo funcionan las clases 1 a 1 gratis?</summary><p>Solo las tres primeras personas que entren tienen 4 clases 1 a 1 conmigo incluidas, una cada tres meses durante el año del programa. ${SHOW_PRICE ? "Normalmente cada clase cuesta $200, así que es un regalo de $800. " : ""}${bonusLeftText}. Cuando se ocupe, el programa sigue incluyendo todo lo demás, sin las clases 1 a 1.</p></details>` : "";
const bonusClose = BONUS_LEFT > 0 ? `<div class="nocost">${bonusLeftText} con 4 clases 1 a 1 incluidas.</div>` : "";

const proofStack = `<div class="cta-social">
        <div class="avatar-stack" aria-hidden="true">
            <span class="av" style="background-image:url('/images/students/watch-1.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-2.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-3.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-4.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-5.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-6.jpg')"></span>
        </div>
        <div class="stars" role="img" aria-label="5 de 5 estrellas">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p class="proof-line">Más de 500 alumnos online en todo el mundo</p>
    </div>`;

const bodyHtml = `

${bonusStrip}

<div style="position:relative"><header class="bar">
    <img src="/waitlist/assets/logo-alegria-white-59.47b95d50.webp" srcset="/waitlist/assets/logo-alegria-white-59.47b95d50.webp 1x, /waitlist/assets/logo-alegria-white-118.2fd43538.webp 2x" width="59" height="60" alt="Alegría">
    <span>Víctor Álvarez Alegría</span>
</header></div>

<section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="eyebrow rise d1">Músicos del 1% · La comunidad de Víctor Alegría</div>
    <h1 class="rise d2">
        Conviértete en un músico del 1%.
        <span class="h1b">Un año entero, conmigo.</span>
    </h1>
    <div class="rule rise d3"></div>
    <p class="sub rise d3">El sistema que me hizo ganar el puesto de Trombón Principal de la Filarmónica de Helsinki y de la Orquesta de Macao, tocar con la Filarmónica de Berlín y la Orquesta del Concertgebouw de Ámsterdam, y que hoy me lleva por el mundo como solista internacional.</p>
    <div class="countdown rise d4" data-countdown aria-live="polite">
        <div><b data-cd="d">--</b><span>Días</span></div>
        <div><b data-cd="h">--</b><span>Horas</span></div>
        <div><b data-cd="m">--</b><span>Min</span></div>
        <div><b data-cd="s">--</b><span>Seg</span></div>
    </div>
    <p class="countdown-label rise d4" data-early>Hasta que termine el precio de entrada anticipada</p>
    ${bonusHero}
    <a class="cta rise d4" href="#precio">Quiero entrar en Músicos del 1%</a>
    ${proofStack}
    <a class="hero-replay rise d4" href="#repeticion">¿Te perdiste la masterclass? Mira la repetición</a>
</section>

<section class="sec" id="repeticion">
    <div class="lead reveal">La repetición de la masterclass</div>
    <div class="rule"></div>
    <h2 class="reveal">La masterclass completa, <em>gratis.</em></h2>
    <div class="replay-box reveal">
        <button class="replay-poster" type="button" data-replay-open aria-label="Ver la repetición de la masterclass">
            <img src="${REPLAY_POSTER}" alt="" loading="lazy">
            <span class="play" aria-hidden="true"></span>
            <span class="replay-tag">Masterclass Músicos del 1% · 59 min</span>
        </button>
        <iframe data-replay-video title="Repetición de la masterclass Músicos del 1%" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen hidden></iframe>
    </div>
    <div class="replay-cta reveal">
        <button class="cta" type="button" data-replay-open style="border:0;cursor:pointer;font-family:var(--sans)">Ver la repetición</button>
        <p class="replay-note">Solo te pido tu correo.</p>
    </div>
</section>

<div class="gate" data-gate hidden role="dialog" aria-modal="true" aria-labelledby="gate-t">
    <form class="gate-card" data-gate-form novalidate>
        <button type="button" class="gate-x" data-gate-close aria-label="Cerrar">&times;</button>
        <div class="lead">Repetición gratuita</div>
        <h3 id="gate-t">¿Dónde te la envío?</h3>
        <p>Escribe tu correo y empieza a verla ahora mismo.</p>
        <input name="email" type="email" required placeholder="Tu correo electrónico" autocomplete="email" inputmode="email" aria-label="Tu correo electrónico">
        <button class="cta" type="submit">Ver la masterclass</button>
        <p class="gate-err" data-gate-err aria-live="polite"></p>
        <p class="gate-legal">Sin spam. Puedes darte de baja cuando quieras. <a href="/privacy">Privacidad</a></p>
    </form>
</div>

<div class="prints">
    <figure class="print side left">
        <img src="/images/students/medellin-group.jpg" alt="Víctor Alegría con los trombonistas de su masterclass en Medellín" loading="lazy">
        <figcaption>Solista Internacional</figcaption>
    </figure>
    <figure class="print main">
        <img src="/victor.jpg" alt="Víctor Alegría con su trombón">
        <figcaption>Víctor Alegría</figcaption>
    </figure>
    <figure class="print side right">
        <img src="/images/guide-victor-helsinki.jpg" alt="Víctor Alegría en el escenario con la Filarmónica de Helsinki" loading="lazy">
        <figcaption>Trombón Principal</figcaption>
    </figure>
</div>

<section class="sec">
    <div class="lead reveal">¿Qué vas a aprender en Músicos del 1%?</div>
    <div class="rule"></div>
    <h2 class="reveal">Cuatro métodos. <em>Un año</em> para dominarlos.</h2>
    <div class="learn-grid">
        <div class="lcard reveal"><div class="n">01</div><div><h3>La Embocadura del 1%</h3><p>Registro agudo sin presión y sin destrozarte los labios.</p></div></div>
        <div class="lcard reveal"><div class="n">02</div><div><h3>La Práctica del 1%</h3><p>Avanza más en 60 minutos que en 4 horas a lo bruto.</p></div></div>
        <div class="lcard reveal"><div class="n">03</div><div><h3>Conquista el escenario como el 1%</h3><p>Convierte los nervios en seguridad y presencia.</p></div></div>
        <div class="lcard reveal"><div class="n">04</div><div><h3>El Acelerador de Carrera del 1%</h3><p>Lo que separa a un buen músico de una carrera de verdad.</p></div></div>
    </div>
</section>

<section class="sec">
    <div class="lead reveal">Qué incluye</div>
    <div class="rule"></div>
    <h2 class="reveal">Todo en un solo sitio, <em>desde tu móvil</em> u ordenador.</h2>
    <div class="inside">
        <div class="photo reveal"><img src="/images/recital-soloista.jpg" alt="Víctor Alegría tocando como solista en recital" loading="lazy"><span class="photo-tag">Víctor Alegría · solista</span></div>
        <ul class="checks">
            <li class="reveal"><b>Clases en directo grupales conmigo</b>, con preguntas y correcciones en vivo.</li>
            <li class="reveal"><b>Los cuatro métodos completos en vídeo.</b></li>
            <li class="reveal"><b>Las rutinas de mis vídeos virales de YouTube</b>, para descargar.</li>
            <li class="reveal"><b>Comunidad privada en Skool</b> donde puedes preguntarme.</li>
            <li class="reveal"><b>Feedback de tus vídeos</b>: respondo tus preguntas en la comunidad.</li>
            <li class="reveal"><b>Contenido exclusivo en español</b> que no está en ninguna red social.</li>
        </ul>
    </div>
</section>

<section class="quote reveal">
    <blockquote>El talento no me llevó a lo más alto. Me llevó un método. Aquí lo tienes completo.</blockquote>
    <cite>Víctor Alegría · Trombón Principal</cite>
</section>

<section class="sec">
    <div class="lead reveal">Antes y después</div>
    <div class="rule"></div>
    <h2 class="reveal">Lo que cambia cuando <em>entras</em>.</h2>
    <div class="ba">
        <div class="col before reveal">
            <h3>Antes</h3>
            <ul>
                <li>El mismo techo de registro desde hace años.</li>
                <li>Horas de estudio sin saber si avanzas.</li>
                <li>Los nervios te roban lo que en casa sale bien.</li>
            </ul>
        </div>
        <div class="col after reveal">
            <h3>Después</h3>
            <ul>
                <li>Registro agudo sin presión.</li>
                <li>Sabes qué estudiar cada día.</li>
                <li>Subes al escenario con un plan, no con miedo.</li>
            </ul>
        </div>
    </div>
</section>

<section class="partners" aria-label="HA COLABORADO CON">
    <div class="lead">HA COLABORADO CON</div>
    <div class="rule"></div>
    <ul class="logo-grid">
        <li class="logo"><img src="/images/partners/berlin-phil.png" alt="Berliner Philharmoniker" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/karajan-academy.png" alt="Karajan Academy" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/concertgebouw.png" alt="Royal Concertgebouw Orchestra" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/helsinki-phil.png" alt="Helsinki Philharmonic Orchestra" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/macao-orchestra.png" alt="Macao Orchestra" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/pmf.png" alt="Pacific Music Festival" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/udk-berlin.png" alt="UdK Berlin" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/conservatorium-amsterdam.png" alt="Conservatorium van Amsterdam" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/tmaf.png" alt="Taipei Music Academy & Festival" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/hk-lower-brass.png" alt="Hong Kong Lower Brass Centre" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/ibrass.png" alt="iBrass Congress Bétera" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/pacific-brass.png" alt="Pacific Brass Festival" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/filarmed.png" alt="Filarmónica de Medellín" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/orquesta-antioquia.png" alt="Orquesta Departamental de Antioquia" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/udea.png" alt="Universidad de Antioquia" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/univalle.png" alt="Universidad del Valle" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/oscam.png" alt="Orquesta Sinfónica de Campeche" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/oaxaca.png" alt="Orquesta Sinfónica de Oaxaca" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/esperanza-azteca.png" alt="Esperanza Azteca" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/trombonanza.png" alt="Trombonanza" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/zywieckie.png" alt="Żywieckie Suwakowanie" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/sinfonica-santa-fe.png" alt="Orquesta Sinfónica de Santa Fe" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/conservatorio-jesus-de-monasterio.png" alt="Conservatorio Jesús de Monasterio, Santander" loading="lazy"></li>
        <li class="logo"><img src="/images/partners/palacio-festivales.png" alt="Palacio de Festivales de Cantabria" loading="lazy"></li>
        <li class="logo tall"><img src="/images/partners/uae-national-orchestra.png" alt="UAE National Orchestra" loading="lazy"></li>
    </ul>
</section>

<section class="testis" aria-label="Alumnos reales. Resultados reales.">
    <div class="lead reveal">Alumnos reales. Resultados reales.</div>
    <div class="rule"></div>
    <h2 class="reveal">Lo que han <em>conseguido</em>.</h2>
    <div class="marquee"><div class="track slow"><article class="tcard"><div class="tphoto" style="background-image:url('/images/testimonios/ian.jpg');background-position:50% 35%"></div><div class="tbody"><div class="tname">Ian <span>· Estados Unidos</span></div><div class="tres">Trombón solista de dos orquestas</div><p>Topeka y Springfield Symphony, ganadas la misma semana.</p></div></article><article class="tcard"><div class="tphoto" style="background-image:url('/images/testimonios/byron.jpg');background-position:70% 30%"></div><div class="tbody"><div class="tname">Byron <span>· Colombia</span></div><div class="tres">Beca completa en Estados Unidos</div><p>Admitido en 3 universidades en un mes. Beca completa en Ball State.</p></div></article><article class="tcard"><div class="tphoto chat" style="background-image:url('/images/testimonios/marat.jpg')"></div><div class="tbody"><div class="tname">Marat <span>· Kazajistán</span></div><div class="tres">Conservatorio de Moscú</div><p>492 de 500 en el examen de acceso, en dos meses.</p></div></article><article class="tcard"><div class="tphoto" style="background-image:url('/images/testimonios/joel.jpg');background-position:50% 40%"></div><div class="tbody"><div class="tname">Joel <span>· España</span></div><div class="tres">Admitido en la Academia Sibelius</div><p>Dos semanas conmigo en Helsinki, y se mudó a Finlandia.</p></div></article><article class="tcard"><div class="tphoto chat" style="background-image:url('/images/testimonios/avidan.jpg')"></div><div class="tbody"><div class="tname">Avidan <span>· Asia</span></div><div class="tres">Asia Youth Orchestra</div><p>Una clase de 30 minutos. Cambió su forma de practicar y ganó.</p></div></article><article class="tcard"><div class="tphoto" style="background-image:url('/images/testimonios/gregoire.jpg');background-position:50% 40%"></div><div class="tbody"><div class="tname">Grégoire <span>· Francia · tuba</span></div><div class="tres">Academista de la Orchestre de Paris</div><p>Trabajamos la mentalidad y sus vídeos de audición.</p></div></article><article class="tcard"><div class="tphoto chat" style="background-image:url('/images/testimonios/ismael.jpg')"></div><div class="tbody"><div class="tname">Ismael <span>· Ecuador</span></div><div class="tres">Gira por Europa</div><p>Una clase, y después una gira por Europa.</p></div></article><article class="tcard"><div class="tphoto" style="background-image:url('/images/testimonios/ruslan.jpg');background-position:50% 35%"></div><div class="tbody"><div class="tname">Ruslan <span>· Ucrania</span></div><div class="tres">Hochschule für Musik Köln</div><p>Admitido en el conservatorio de Colonia en dos meses.</p></div></article><article class="tcard"><div class="tphoto chat" style="background-image:url('/images/testimonios/cristian.jpg')"></div><div class="tbody"><div class="tname">Cristian <span>· México</span></div><div class="tres">El máster que creía imposible</div><p>Entró en el máster que pensaba que no podía hacer.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto" style="background-image:url('/images/testimonios/ian.jpg');background-position:50% 35%"></div><div class="tbody"><div class="tname">Ian <span>· Estados Unidos</span></div><div class="tres">Trombón solista de dos orquestas</div><p>Topeka y Springfield Symphony, ganadas la misma semana.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto" style="background-image:url('/images/testimonios/byron.jpg');background-position:70% 30%"></div><div class="tbody"><div class="tname">Byron <span>· Colombia</span></div><div class="tres">Beca completa en Estados Unidos</div><p>Admitido en 3 universidades en un mes. Beca completa en Ball State.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto chat" style="background-image:url('/images/testimonios/marat.jpg')"></div><div class="tbody"><div class="tname">Marat <span>· Kazajistán</span></div><div class="tres">Conservatorio de Moscú</div><p>492 de 500 en el examen de acceso, en dos meses.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto" style="background-image:url('/images/testimonios/joel.jpg');background-position:50% 40%"></div><div class="tbody"><div class="tname">Joel <span>· España</span></div><div class="tres">Admitido en la Academia Sibelius</div><p>Dos semanas conmigo en Helsinki, y se mudó a Finlandia.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto chat" style="background-image:url('/images/testimonios/avidan.jpg')"></div><div class="tbody"><div class="tname">Avidan <span>· Asia</span></div><div class="tres">Asia Youth Orchestra</div><p>Una clase de 30 minutos. Cambió su forma de practicar y ganó.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto" style="background-image:url('/images/testimonios/gregoire.jpg');background-position:50% 40%"></div><div class="tbody"><div class="tname">Grégoire <span>· Francia · tuba</span></div><div class="tres">Academista de la Orchestre de Paris</div><p>Trabajamos la mentalidad y sus vídeos de audición.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto chat" style="background-image:url('/images/testimonios/ismael.jpg')"></div><div class="tbody"><div class="tname">Ismael <span>· Ecuador</span></div><div class="tres">Gira por Europa</div><p>Una clase, y después una gira por Europa.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto" style="background-image:url('/images/testimonios/ruslan.jpg');background-position:50% 35%"></div><div class="tbody"><div class="tname">Ruslan <span>· Ucrania</span></div><div class="tres">Hochschule für Musik Köln</div><p>Admitido en el conservatorio de Colonia en dos meses.</p></div></article><article class="tcard" aria-hidden="true"><div class="tphoto chat" style="background-image:url('/images/testimonios/cristian.jpg')"></div><div class="tbody"><div class="tname">Cristian <span>· México</span></div><div class="tres">El máster que creía imposible</div><p>Entró en el máster que pensaba que no podía hacer.</p></div></article></div></div>
    <div class="marquee mcs" aria-hidden="true"><div class="track slower"><div class="mcph" style="background-image:url('/images/testimonios/mc-1.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-2.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-3.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-4.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-5.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-1.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-2.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-3.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-4.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-5.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-1.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-2.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-3.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-4.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-5.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-1.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-2.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-3.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-4.jpg')"></div><div class="mcph" style="background-image:url('/images/testimonios/mc-5.jpg')"></div></div></div>
</section>

<section class="pricing" id="precio">
    <div class="lead">Únete hoy</div>
    <div class="rule" style="margin:18px auto 0"></div>
    <div class="price-card reveal" data-price-card>
        <div class="tag" data-early>Entrada anticipada · hasta el 7 de enero</div>
        <div class="tag" data-late hidden>Precio normal</div>
        <div class="plan">Músicos del 1% · 12 meses</div>
        ${SHOW_PRICE ? `<div class="was" data-early>$${PRICE_FULL}</div>
        <div class="now"><small class="cur">$</small><span data-price>${PRICE_EARLY}</span><small>USD / año</small></div>` : ""}
        <div class="per">Un solo pago. Un año completo de acceso.</div>
        ${SHOW_PRICE ? `<div class="save" data-early>Te ahorras $${PRICE_FULL - PRICE_EARLY} entrando ahora</div>` : ""}
        <ul class="checks">
            <li>Los cuatro métodos completos en vídeo</li>
            <li>Clases en directo grupales con Víctor</li>
            <li>Feedback de tus vídeos en la comunidad</li>
            <li>Rutinas descargables y contenido exclusivo</li>
        </ul>
        ${bonusCard}
        <a class="cta" href="${STRIPE_EARLY}" data-buy>Quiero entrar ahora</a>
        <p class="secure">&#128274; Pago seguro en Skool. Entras a la comunidad al momento.</p>
        <p class="after-note" data-early>${SHOW_PRICE ? `Este precio se acaba el jueves 7 de enero. Después: $${PRICE_FULL}.` : "El precio de entrada anticipada se acaba el jueves 7 de enero."}</p>
    </div>
    ${SHOW_PRICE ? `<div class="fx reveal">
        <div class="fx-h">Tu precio en tu moneda</div>
        <div class="fxgrid" data-early>${fxGrid(PRICE_EARLY)}</div>
        <div class="fxgrid" data-late hidden>${fxGrid(PRICE_FULL)}</div>
        <p class="fxnote">Cobro en dólares (USD). Tu banco lo convierte a tu moneda. Tipo de cambio oficial del 8 de diciembre de 2026; cifras aproximadas.</p>
    </div>` : ""}
    ${proofStack}
</section>

<section class="sec">
    <div class="lead reveal">Cómo entrar</div>
    <div class="rule"></div>
    <h2 class="reveal">Tres pasos y <em>estás dentro</em>.</h2>
    <div class="steps">
        <div class="step reveal"><h3>Pulsa el botón</h3><p>Te lleva a la comunidad en Skool.</p></div>
        <div class="step reveal"><h3>Paga con tarjeta</h3><p>Un solo pago, seguro, en Skool.</p></div>
        <div class="step reveal"><h3>Estás dentro</h3><p>Entras al momento y empiezas por la primera lección.</p></div>
    </div>
</section>

<section class="sec">
    <div class="lead reveal">Preguntas frecuentes</div>
    <div class="rule"></div>
    <div class="faq">
        <details><summary>¿Para quién es?</summary><p>Para músicos de metal mayores de 18 años que quieren tocar mejor que nunca, también si vuelves al instrumento después de años.</p></details>
        <details><summary>¿Sirve si no toco el trombón?</summary><p>Sí: trompeta, trompa, trombón, bombardino y tuba.</p></details>
        <details><summary>¿Cuánto tiempo necesito al día?</summary><p>Te recomiendo un mínimo de 20 a 25 minutos al día con la rutina. Con eso ya vas a notar una transformación real. A partir de ahí, depende del tiempo que tenga cada uno: si puedes dedicarle más, el método te enseña a aprovecharlo para avanzar más rápido; y si un día solo tienes esos 20 minutos, es suficiente. Lo que te cambia no son las horas, es la constancia: un 1% mejor cada día.</p></details>
        ${bonusFaq}
        <details><summary>¿Cómo entro después de pagar?</summary><p>Al momento: pagas en Skool y entras directamente en la comunidad. Skool gestiona todo el pago, así que si tienes cualquier problema con el cobro o el acceso, escribe a su soporte en <a href="https://help.skool.com" target="_blank" rel="noopener">help.skool.com</a>.</p></details>
        <details><summary>¿En qué moneda pago?</summary><p>En dólares. Ves el importe en Skool antes de pagar, y tu banco lo convierte a tu moneda.</p></details>
        <details><summary>¿Puedo pagar a plazos?</summary><p>De momento no, pero estamos trabajando en ello.</p></details>
        <details><summary>¿Hay garantía?</summary><p>No, y no hago reembolsos. Esto es como el gimnasio: yo te doy la rutina, la dieta y te enseño cada ejercicio, pero no puedo levantar las pesas por ti. Apuntarte no cambia nada por sí solo. Si trabajas duro y haces lo que te digo, tienes muchas más probabilidades de conseguir tus objetivos, sean los que sean.</p></details>
    </div>
</section>

<section class="close-cta">
    <div class="fire">Un 1% mejor cada día. En un año, otro músico.</div>
    <div class="ctawrap">
        <a class="cta" href="#precio">Quiero entrar en Músicos del 1%</a>
        <div class="nocost" data-early>${SHOW_PRICE ? `Precio de entrada anticipada: $${PRICE_EARLY}. Se acaba el jueves 7 de enero.` : "La entrada anticipada se acaba el jueves 7 de enero."}</div>
        ${bonusClose}
    </div>
</section>

<section class="stats" aria-label="Víctor Alegría en cifras">
    <div class="in">
        <div><b>19+</b><span>Años de experiencia</span></div>
        <div><b>30+</b><span>Países donde ha actuado</span></div>
        <div><b>500+</b><span>Alumnos online en todo el mundo</span></div>
    </div>
</section>

<div class="footer">
    <div class="copy">&copy;2026 Victor Alegria Music</div>
    <div class="links">
        <a href="/privacy">Política de privacidad</a><span>|</span><a href="#">Términos y condiciones</a>
    </div>
</div>`;

const bodyScript0 = `
/* Scroll reveal: mark html.js, then show each .reveal block as it enters the screen. */
(function () {
    document.documentElement.classList.add('js');
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
})();
/* Early-bird switch + countdown. Before the deadline: early price and early Stripe link.
   After it: the strip and countdown disappear, the card shows the full price and link. */
(function () {
    if (!${JSON.stringify(EARLY_DEADLINE_UTC)}) return; // no date: stay on the early price
    var deadline = new Date(${JSON.stringify(EARLY_DEADLINE_UTC)}).getTime();
    var FULL = ${SHOW_PRICE ? PRICE_FULL : 0}, FULL_LINK = ${JSON.stringify(STRIPE_FULL)};
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function ended() {
        document.querySelectorAll('[data-early]').forEach(function (el) { el.hidden = true; el.style.display = 'none'; });
        document.querySelectorAll('[data-late]').forEach(function (el) { el.hidden = false; });
        var cd = document.querySelector('[data-countdown]'); if (cd) cd.style.display = 'none';
        var p = document.querySelector('[data-price]'); if (p) p.textContent = FULL;
        var b = document.querySelector('[data-buy]'); if (b) b.setAttribute('href', FULL_LINK);
        var card = document.querySelector('[data-price-card]'); if (card) card.classList.add('ended');
    }
    function tick() {
        var left = deadline - Date.now();
        if (left <= 0) { ended(); return; }
        var s = Math.floor(left / 1000);
        var set = function (k, v) { var el = document.querySelector('[data-cd="' + k + '"]'); if (el) el.textContent = v; };
        set('d', Math.floor(s / 86400)); set('h', pad(Math.floor(s % 86400 / 3600)));
        set('m', pad(Math.floor(s % 3600 / 60))); set('s', pad(s % 60));
        setTimeout(tick, 1000);
    }
    tick();
})();
/* Replay gate: the first click asks for the email (/api/subscribe, source es-replay),
   then plays the video. A returning visitor (localStorage) goes straight to the video. */
(function () {
    var KEY = 'mdl_replay_email';
    var gate = document.querySelector('[data-gate]');
    var form = document.querySelector('[data-gate-form]');
    var err = document.querySelector('[data-gate-err]');
    var video = document.querySelector('[data-replay-video]');
    var poster = document.querySelector('.replay-poster');
    if (!gate || !form || !video) return;
    function play() {
        if (!video.getAttribute('src')) video.setAttribute('src', ${JSON.stringify(REPLAY_VIDEO)});
        video.hidden = false; if (poster) poster.style.display = 'none';
        document.getElementById('repeticion').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function known() { try { return !!localStorage.getItem(KEY); } catch (_) { return false; } }
    function open() {
        if (known()) { play(); return; }
        gate.hidden = false; err.textContent = '';
        setTimeout(function () { var i = form.querySelector('input'); if (i) i.focus(); }, 30);
    }
    function close() { gate.hidden = true; }
    document.querySelectorAll('[data-replay-open]').forEach(function (b) { b.addEventListener('click', open); });
    gate.addEventListener('click', function (e) { if (e.target === gate) close(); });
    document.querySelector('[data-gate-close]').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !gate.hidden) close(); });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = (form.email.value || '').trim();
        if (!/^[^\\s@]+@[^\\s@.]+(\\.[^\\s@.]+)*\\.[A-Za-z]{2,}$/.test(email)) { err.textContent = 'Revisa tu correo, parece que falta algo.'; return; }
        var btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Un momento...';
        var vid = (window.__t && window.__t.vid) || '';
        if (!vid) { try { vid = localStorage.getItem('tv') || ''; } catch (_) {} }
        var eventId = ''; try { eventId = (crypto && crypto.randomUUID) ? crypto.randomUUID() : ''; } catch (_) {}
        function done() { try { localStorage.setItem(KEY, email); } catch (_) {} close(); play(); }
        fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, source: 'es-replay', vid: vid, eventId: eventId }) })
            .then(function (r) { return r.json().catch(function () { return {}; }); })
            .then(function (j) {
                if (j && j.error === 'invalid_email') { err.textContent = 'Revisa tu correo, parece que falta algo.'; btn.disabled = false; btn.textContent = 'Ver la masterclass'; return; }
                done(); // any other server hiccup: never block the viewer
            })
            .catch(done);
    });
})();
`;

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Caveat:wght@600&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <script id="body-0" dangerouslySetInnerHTML={{ __html: bodyScript0 }} />
    </>
  );
}
