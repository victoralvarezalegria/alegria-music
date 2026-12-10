import type { Metadata } from "next";

// Victor's copy and the registration script from victor-site-handoff/funnel/watch.html,
// unchanged. Rebuilt 2026-10-24 on alegriamusic.net's own design system, adding a student
// proof stack (Medellín masterclass faces, stars, 500+ students), polaroids, the site's stats
// band and four HyperFrames loops (source: Victor Alegria Music/output/watch-point-loops).

export const metadata: Metadata = {
  title: "The 1% Method Masterclass. Victor Alegria",
  description: "A free on-demand masterclass for serious brass players. Unlock the high register, win auditions, end stage fright, without adding a single hour of practice. With Victor Alegria. Watch it whenever you want.",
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
}/* === Partner logos: same box, same size, all white === */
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

`;

const bodyHtml = `<header class="bar">
    <img src="/waitlist/assets/logo-alegria-white-59.47b95d50.webp" srcset="/waitlist/assets/logo-alegria-white-59.47b95d50.webp 1x, /waitlist/assets/logo-alegria-white-118.2fd43538.webp 2x" width="59" height="60" alt="Alegría">
    <span>Víctor Álvarez Alegría</span>
</header>

<section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <!-- ON-DEMAND copy of index.html (2026-09-08). Same page, same promise,
         minus the live-event framing: no date, no seat cap, no reminder.
         Sign-up lands straight on the /masterclass viewing room and the
         contact goes on AC list 10 "Automated Masterclass Leads", NOT list 5, so the
         live countdown automation never fires for them.
         Promise copied VERBATIM from slide 1 of the masterclass deck, so the ad,
         this page, and the masterclass's opening slide all make the same promise. -->
    <div class="eyebrow rise d1">A Free Masterclass For Serious Brass Players</div>
    <h1 class="rise d2">
        Unlock the high register. Win auditions. End stage fright.
        <span class="h1b">Without adding a single hour of practice.</span>
    </h1>
    <div class="rule rise d3"></div>
    <a class="cta rise d4" href="#open-popup" data-t="open-popup">YES! Watch The Masterclass Now!</a>
    <div class="cta-social rise d4">
        <div class="avatar-stack" aria-hidden="true">
            <span class="av" style="background-image:url('/images/students/watch-1.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-2.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-3.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-4.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-5.jpg')"></span>
            <span class="av" style="background-image:url('/images/students/watch-6.jpg')"></span>
        </div>
        <div class="stars" role="img" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p class="proof-line">500+ online students worldwide</p>
    </div>
</section>

<div class="prints">
    <figure class="print side left">
        <img src="/images/students/medellin-group.jpg" alt="Victor Alegria with the trombonists of his masterclass in Medellín" loading="lazy">
        <figcaption>International Soloist</figcaption>
    </figure>
    <figure class="print main">
        <img src="/victor.jpg" alt="Victor Alegria, Principal Trombone of the Helsinki Philharmonic, with his trombone">
        <figcaption>Victor Alegria</figcaption>
    </figure>
    <figure class="print side right">
        <img src="/images/guide-victor-helsinki.jpg" alt="Victor Alegria on stage at the Helsinki Philharmonic" loading="lazy">
        <figcaption>Principal Trombone</figcaption>
    </figure>
</div>
<div class="prints row2">
    <figure class="print small tilt-l">
        <img src="/images/watch/with-dudamel.jpg" alt="Victor Alegria with conductor Gustavo Dudamel" loading="lazy">
    </figure>
    <figure class="print small tilt-r">
        <img src="/images/watch/orchestra-section.jpg" alt="Victor Alegria playing in the orchestra's trombone section" loading="lazy">
    </figure>
    <figure class="print small tilt-l wide">
        <img src="/images/watch/soloist.jpg" alt="Victor Alegria performing as soloist in front of the orchestra" loading="lazy">
    </figure>
    <figure class="print small tilt-r">
        <img src="/images/watch/with-rattle.jpg" alt="Victor Alegria with conductor Sir Simon Rattle" loading="lazy">
    </figure>
    <figure class="print small tilt-l wide pos-r">
        <img src="/images/watch/masterclass-playing.jpg" alt="Victor Alegria playing in front of the trombonists at one of his masterclasses" loading="lazy">
    </figure>
    <figure class="print small tilt-r wide">
        <img src="/images/watch/stage-playing.jpg" alt="Victor Alegria playing on stage" loading="lazy">
    </figure>
    <figure class="print small tilt-l wide">
        <img src="/images/watch/masterclass-group.jpg" alt="Victor Alegria with the trombonists of one of his masterclasses" loading="lazy">
    </figure>
</div>

<section class="partners" aria-label="HAS COLLABORATED WITH">
    <div class="lead">HAS COLLABORATED WITH</div>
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

<section class="points">
        <div class="lead">FREE ON-DEMAND TRAINING WITH VICTOR ALEGRIA:</div>
        <div class="rule"></div>
        <div class="learn-rows">
        <div class="learn-row">
            <div class="viz"><video src="/videos/watch/point-1.mp4" poster="/videos/watch/point-1.jpg" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video></div>
            <div class="learn-text">
                <div class="learn-num">01</div>
                <div class="benefit"><b>Unlock Your High Register:</b> The air and lip-corner system that expands your range without pressure, forcing, or wrecked chops.</div>
            </div>
        </div>
        <div class="learn-row">
            <div class="viz"><video src="/videos/watch/point-2.mp4" poster="/videos/watch/point-2.jpg" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video></div>
            <div class="learn-text">
                <div class="learn-num">02</div>
                <div class="benefit"><b>Play With Real Confidence:</b> Why stage fright is not a stage problem, and the off-stage habits that end it for good.</div>
            </div>
        </div>
        <div class="learn-row">
            <div class="viz"><video src="/videos/watch/point-3.mp4" poster="/videos/watch/point-3.jpg" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video></div>
            <div class="learn-text">
                <div class="learn-num">03</div>
                <div class="benefit"><b>Win When It Counts:</b> The exact preparation system Victor used to win Principal Trombone of the Helsinki Philharmonic and the Macao Orchestra.</div>
            </div>
        </div>
        <div class="learn-row">
            <div class="viz"><video src="/videos/watch/point-4.mp4" poster="/videos/watch/point-4.jpg" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video></div>
            <div class="learn-text">
                <div class="learn-num">04</div>
                <div class="benefit"><b>Practice Less, Progress More:</b> The 40/60 rule that gets you further in 60 to 90 focused minutes than 4 hours of grinding ever will.</div>
            </div>
        </div>
        </div>
</section>

<section class="close-cta">
        <div class="fire">&#128293; Watch it right now, or whenever you want. &#128293;</div>

        <div class="ctawrap">
            <a class="cta" href="#open-popup" data-t="open-popup">YES! Watch The Masterclass Now!</a>
            <div class="cta-social">
                <div class="avatar-stack" aria-hidden="true">
                    <span class="av" style="background-image:url('/images/students/watch-1.jpg')"></span>
                    <span class="av" style="background-image:url('/images/students/watch-2.jpg')"></span>
                    <span class="av" style="background-image:url('/images/students/watch-3.jpg')"></span>
                    <span class="av" style="background-image:url('/images/students/watch-4.jpg')"></span>
                    <span class="av" style="background-image:url('/images/students/watch-5.jpg')"></span>
                    <span class="av" style="background-image:url('/images/students/watch-6.jpg')"></span>
                </div>
                <div class="stars" role="img" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p class="proof-line">500+ online students worldwide</p>
            </div>
            <div class="nocost">100% Free. Instant access. Start watching in the next 30 seconds.</div>
        </div>
</section>

<!-- The site's orange stats band, numbers as on alegriamusic.net -->
<section class="stats" aria-label="Victor Alegria in numbers">
    <div class="in">
        <div><b>19+</b><span>Years of experience</span></div>
        <div><b>30+</b><span>Countries performed</span></div>
        <div><b>500+</b><span>Online students worldwide</span></div>
    </div>
</section>

<div class="footer">
    <div class="copy">&copy;2026 Victor Alegria Music</div>
    <div class="links">
        <a href="/privacy">Privacy Policy</a><span>|</span><a href="#">Terms and Conditions</a>
    </div>
    <div class="disclaimer">
        <p>This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc.</p>
        <p>NOT GOOGLE: This site is not a part of the Google website or Google Inc. Additionally, this site is NOT endorsed by Google in any way.</p>
    </div>
</div>

<!-- === REGISTRATION POPUP === -->
<div class="overlay" id="popup">
    <div class="modal">
        <button class="close" id="closeBtn" aria-label="Close">&times;</button>
        <h2>Get Instant Access</h2>
        <p class="sub">The 1% Method: a free masterclass with Victor Alegria, Principal Trombone of the Helsinki Philharmonic. The video opens the moment you sign up.</p>
        <form id="regForm">
            <input type="text" name="firstname" placeholder="Your first name" required>
            <input type="email" name="email" placeholder="Your best email" required>
            <input type="tel" name="phone" placeholder="Your phone number" autocomplete="tel" inputmode="tel" required>
            <!-- Visitor id, filled by /t.js. Hidden rather than read live at
                 submit time so the redirect never waits on /api/t/init. -->
            <input id="lf-vid" name="vid" type="hidden" value="">
            <button type="submit">WATCH NOW!</button>
        </form>
        <div class="formmsg" id="formMsg"></div>
        <p class="fine">No spam, ever. Unsubscribe any time.</p>
    </div>
</div>`;

const bodyScript0 = `
/* Posts to our own serverless function, which holds the ActiveCampaign key.
   The key is NEVER in this file: page source is public to every visitor. */
var REGISTRATION_ENDPOINT = "/api/subscribe";
/* On-demand: skip the date page and land straight on the viewing room.
   No .html: vercel.json sets cleanUrls, so /masterclass.html 308s to /masterclass. */
var THANK_YOU_PAGE = "/masterclass";
/* Tells /api/subscribe to use the on-demand list (AC list 10), not the live
   registration list (5) whose automation sends the countdown emails. */
var REGISTRATION_SOURCE = "ondemand";

var popup = document.getElementById('popup');
function setOpen(open) { popup.classList.toggle('open', open); }
document.querySelectorAll('a[href="#open-popup"]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); setOpen(true); });
});
document.getElementById('closeBtn').addEventListener('click', function () { setOpen(false); });
popup.addEventListener('click', function (ev) { if (ev.target === popup) setOpen(false); });
document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') setOpen(false); });

var form = document.getElementById('regForm');
var msg = document.getElementById('formMsg');
var submitBtn = form.querySelector('button[type=submit]');

form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var email = form.email.value.trim();
    var firstName = form.firstname.value.trim();
    var phone = form.phone.value.trim();

    /* Attribution. One id for this Lead, shared by the row /api/subscribe writes
       and any server-side ad event later, so the conversion is never counted
       twice. The visitor id comes from the hidden field t.js filled, with the
       localStorage mirror as the fallback when t.js has not answered yet. */
    var eventId = '';
    try { eventId = (crypto && crypto.randomUUID) ? crypto.randomUUID() : ''; } catch (_) {}
    var vidField = document.getElementById('lf-vid');
    var vid = (vidField && vidField.value) || '';
    if (!vid) { try { vid = localStorage.getItem('tv') || ''; } catch (_) {} }

    submitBtn.disabled = true;
    submitBtn.textContent = 'OPENING THE MASTERCLASS...';
    msg.style.display = 'none';

    fetch(REGISTRATION_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, firstName: firstName, phone: phone, source: REGISTRATION_SOURCE, vid: vid, eventId: eventId })
    })
    .then(function (r) { return r.json().catch(function () { return {}; }); })
    .then(function (data) {
        if (data && data.ok) {
            /* Parked for the next page, which posts the registration conversion
               (/api/t/registered) once the lead reaches the viewing room. */
            try { sessionStorage.setItem('va_lead', JSON.stringify({ email: email, firstName: firstName, vid: vid })); } catch (_) {}
            window.location.href = THANK_YOU_PAGE;
            return;
        }
        fail(data && data.error === 'invalid_email'
            ? 'That email does not look right. Try again?'
            : data && (data.error === 'invalid_phone' || data.error === 'missing_phone')
            ? 'Please enter a valid phone number, with your country code.'
            : 'Something went wrong. Please try again.');
    })
    .catch(function () {
        fail('Could not reach the server. Check your connection and try again.');
    });

    function fail(text) {
        msg.textContent = text;
        msg.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = 'WATCH NOW!';
    }
});

/* Park the visitor id in the hidden field as soon as t.js has one. Resolving it
   here rather than at submit time keeps the redirect instant even on a cold
   /api/t/init, and the localStorage fallback in the handler covers the case
   where t.js has not answered yet. */
(function fillVid(tries) {
    if (window.__t && window.__t.vid) {
        window.__t.vid().then(function (v) {
            var f = document.getElementById('lf-vid');
            if (f && v) f.value = v;
        }).catch(function () {});
        return;
    }
    if ((tries || 0) < 40) setTimeout(function () { fillVid((tries || 0) + 1); }, 100);
})(0);
`;

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Caveat:wght@600&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <script
        id="body-0"
        dangerouslySetInnerHTML={{ __html: bodyScript0 }}
      />
    </>
  );
}
