import type { Metadata } from "next";

// Thank-you page for the Spanish live masterclass (Músicos del 1%, Tue 5 Jan 2027,
// 15:00 UTC). Shows the date in every main time zone plus the visitor's own,
// calendar buttons, and fires the same server-side registration conversion as
// /masterclass (va_lead parked by the form on /musicos-del-1).

export const metadata: Metadata = {
  title: "¡Plaza reservada! · Músicos del 1% · Víctor Alegría",
  description: "Tu plaza para la masterclass gratuita Músicos del 1% está reservada.",
  robots: { index: false, follow: false },
};

// New Zoom link for 5 Jan goes here. Empty = the page says the link arrives by email.
const ZOOM = "" as string;
const ZOOM_ID = "" as string;

const GCAL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("Músicos del 1% · Masterclass gratuita con Víctor Alegría") +
  "&dates=20270105T150000Z/20270105T163000Z" +
  "&details=" + encodeURIComponent("Masterclass gratuita en directo por Zoom.\n\n" + (ZOOM ? "Entrar: " + ZOOM + "\n\n" : "") + "Trae libreta y boli.") +
  "&location=" + encodeURIComponent(ZOOM);

const css = `
:root { --bg:#1a1d24; --card:#22262f; --line:#2e3340; --ink:#e8e8e8; --muted:#8a8f9a; --accent:#FF6B35; --accent-dark:#E85A26;
  --serif:"Cormorant Garamond", Georgia, serif; --sans:"Space Grotesk", Helvetica, Arial, sans-serif; }
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:var(--sans); background:var(--bg); color:var(--ink); -webkit-font-smoothing:antialiased; }
.bar { display:flex; align-items:center; gap:12px; padding:22px 28px; }
.bar img { width:40px; height:auto; }
.bar span { font-size:13px; letter-spacing:0.18em; text-transform:uppercase; color:rgba(232,232,232,0.8); }
main { max-width:640px; margin:0 auto; padding:48px 24px 80px; text-align:center; }
.eyebrow { font-size:12px; letter-spacing:0.22em; text-transform:uppercase; color:var(--accent); margin-bottom:18px; }
h1 { font-family:var(--serif); font-weight:300; font-size:clamp(40px,7vw,60px); line-height:1.05; margin-bottom:18px; }
h1 em { color:var(--accent); }
.zoom { margin:22px 0 34px; font-size:14px; color:var(--muted); line-height:1.7; }
.zoom b { color:var(--ink); font-weight:600; }
.zoom a { color:var(--accent); font-weight:600; text-decoration:underline; text-underline-offset:3px; }
.lede { color:var(--muted); font-size:16px; line-height:1.6; margin-bottom:34px; }
.card { background:var(--card); border:1px solid var(--line); border-radius:0.3rem; padding:26px 22px; margin-bottom:28px; }
.day { font-family:var(--serif); font-size:30px; margin-bottom:8px; }
.day b { color:var(--accent); font-weight:600; }
.local { font-size:14px; margin-bottom:14px; }
.local:empty { display:none; }
.zones { display:flex; flex-wrap:wrap; justify-content:center; gap:6px 16px; font-size:13px; color:var(--muted); }
.zones b { color:var(--ink); font-weight:500; }
.cta { display:inline-block; background:var(--accent); color:#fff; text-decoration:none; text-transform:uppercase;
  letter-spacing:0.12em; font-weight:600; font-size:14px; padding:16px 28px; border-radius:0.3rem; transition:background .2s; }
.cta:hover { background:var(--accent-dark); }
.steps { text-align:left; margin-top:38px; display:grid; gap:14px; }
.step { display:flex; gap:14px; align-items:flex-start; font-size:15px; line-height:1.55; color:var(--ink); }
.step span { flex:none; width:28px; height:28px; border-radius:50%; border:1px solid var(--accent); color:var(--accent);
  display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:600; }
.step small { display:block; color:var(--muted); font-size:13.5px; }
.foot { text-align:center; color:var(--muted); font-size:12px; padding:30px 20px; border-top:1px solid var(--line); }
.foot a { color:var(--muted); }
`;

const zoomBlock = ZOOM ? `<div class="zoom">
    <div>Enlace de Zoom · ID de reunión <b>${ZOOM_ID}</b></div>
    <a href="${ZOOM}" target="_blank" rel="noopener">Entrar a la masterclass en Zoom &rarr;</a>
  </div>` : "";

const bodyHtml = `<header class="bar">
  <img src="/waitlist/assets/logo-alegria-white-59.47b95d50.webp" width="59" height="60" alt="Alegría">
  <span>Víctor Álvarez Alegría</span>
</header>
<main>
  <div class="eyebrow">Músicos del 1% · Masterclass gratuita</div>
  <h1>¡Tu plaza está <em>reservada!</em></h1>
  <p class="lede">Nos vemos en directo por Zoom. ${ZOOM ? "Aquí tienes tu enlace para entrar; también te lo enviamos por email." : "Te enviamos el enlace para entrar por email."}</p>
  <div class="card">
    <div class="day">Martes <b>5 de enero</b></div>
    <div class="local" data-local-time></div>
    <div class="zones">
      <span>España <b>16:00</b></span>
      <span>México <b>09:00</b></span>
      <span>Colombia · Perú <b>10:00</b></span>
      <span>Venezuela <b>11:00</b></span>
      <span>Argentina · Chile <b>12:00</b></span>
    </div>
  </div>
  <a class="cta" href="${GCAL}" target="_blank" rel="noopener">Añadir a Google Calendar</a>
  ${zoomBlock}
  <div class="steps">
    <div class="step"><span>1</span><div>${ZOOM ? "Guarda tu enlace de Zoom.<small>Lo tienes justo arriba y también te llega" : "Busca tu enlace de Zoom.<small>Te llega"} por email de Victor Alegria Music. Si no lo ves, mira en Spam o Promociones.</small></div></div>
    <div class="step"><span>2</span><div>Guarda la fecha en tu calendario.<small>La masterclass es en directo: quien está en directo saca mucho más.</small></div></div>
    <div class="step"><span>3</span><div>Estate muy atento y trae libreta y boli.<small>Apunta todo lo importante: lo que te voy a contar me ha permitido tocar con las mejores orquestas del mundo y viajar por el mundo como solista, y te lo voy a dar gratis. No te pierdas ni un segundo y quédate hasta el final, porque literalmente te puede cambiar la vida.</small></div></div>
  </div>
</main>
<div class="foot">&copy;2026 Victor Alegria Music · <a href="/privacy">Política de privacidad</a></div>`;

const bodyScript0 = `
(function () {
    var el = document.querySelector('[data-local-time]');
    if (!el || !window.Intl) return;
    try {
        var d = new Date(Date.UTC(2027, 0, 5, 15, 0));
        el.textContent = 'En tu hora local: ' + new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(d);
    } catch (_) {}
})();

/* Registration conversion. Written SERVER-side by /api/t/registered, not by a
   browser event, because "reached the viewing room after the form" is the
   number an ad set gets optimised against and it must not depend on a fetch
   finishing on a flaky phone. Fires once per opt-in: only when the sign-up
   form on this visit parked va_lead in sessionStorage (so a returning lead
   opening a replay link from an email is not counted as a new registration),
   and never twice for the same lead. The email rides along from the form; if
   it is missing, the server finds the person from the visitor id instead. */
(function () {
    var lead = null;
    try { lead = JSON.parse(sessionStorage.getItem('va_lead') || 'null'); } catch (e) {}
    if (!lead || !lead.email) return;
    var done = '';
    try { done = sessionStorage.getItem('va_reg_done') || ''; } catch (e) {}
    if (done === lead.email) return;
    try { sessionStorage.setItem('va_reg_done', lead.email); } catch (e) {}
    var eventId = '';
    try { eventId = (crypto && crypto.randomUUID) ? crypto.randomUUID() : ''; } catch (e) {}
    var vid = lead.vid || '';
    if (!vid) { try { vid = localStorage.getItem('tv') || ''; } catch (e) {} }

    function post(v) {
        try {
            fetch('/api/t/registered', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    vid: v || vid || null,
                    email: lead.email || null,
                    firstName: lead.firstName || null,
                    eventId: eventId || null
                }),
                keepalive: true
            }).catch(function () {});
        } catch (e) {}
    }

    if (window.__t && window.__t.vid) window.__t.vid().then(post, function () { post(''); });
    else setTimeout(function () { post(''); }, 600);
})();
`;

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <script id="body-0" dangerouslySetInnerHTML={{ __html: bodyScript0 }} />
    </>
  );
}
