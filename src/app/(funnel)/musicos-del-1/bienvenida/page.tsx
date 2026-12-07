import type { Metadata } from "next";

// DRAFT (2026-12-07): where Stripe sends buyers after paying for Músicos del 1%.
// Set this URL as the Payment Link's "after payment" redirect.

export const metadata: Metadata = {
  title: "¡Bienvenido a Músicos del 1%! · Víctor Alegría",
  robots: { index: false, follow: false },
};

const SKOOL_URL = "https://www.skool.com/musicos-del-1-6444";
const SUPPORT_EMAIL = "info@alegriamusic.net"; // [COMPLETAR VICTOR] email de soporte real

const css = `
:root { --bg:#1a1d24; --card:#22262f; --line:#2e3340; --ink:#e8e8e8; --muted:#8a8f9a; --accent:#FF6B35; --accent-dark:#E85A26;
  --serif:"Cormorant Garamond", Georgia, serif; --sans:"Space Grotesk", Helvetica, Arial, sans-serif; }
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:var(--sans); background:var(--bg); color:var(--ink); -webkit-font-smoothing:antialiased; }
.wrap { max-width:720px; margin:0 auto; padding:90px 24px 80px; text-align:center; }
.eyebrow { color:var(--accent); font-weight:500; font-size:12px; letter-spacing:0.22em; text-transform:uppercase; margin-bottom:22px; }
h1 { font-family:var(--serif); font-weight:300; font-size:56px; line-height:1.08; color:#fff; }
h1 em { display:block; font-size:34px; margin-top:12px; color:var(--ink); }
.rule { width:48px; height:1px; background:var(--accent); margin:28px auto; }
ol { list-style:none; text-align:left; display:flex; flex-direction:column; gap:14px; margin-top:10px; counter-reset:s; }
li { background:var(--card); border:1px solid var(--line); border-radius:0.3rem; padding:20px 22px 20px 70px; position:relative; font-size:16px; line-height:1.6; color:#c9ccd3; }
li::before { counter-increment:s; content:counter(s); position:absolute; left:20px; top:18px; width:34px; height:34px; border-radius:50%;
  border:1px solid var(--accent); color:var(--accent); font-family:var(--serif); font-size:20px; display:flex; align-items:center; justify-content:center; }
li b { color:#fff; }
.cta { display:inline-flex; margin-top:34px; padding:21px 42px; background:var(--accent); color:#fff; text-decoration:none; font-weight:600;
  font-size:15px; letter-spacing:0.12em; text-transform:uppercase; border-radius:0.3rem; box-shadow:0 18px 40px -14px rgba(255,107,53,0.7); }
.cta:hover { background:var(--accent-dark); }
.help { margin-top:30px; font-size:14px; line-height:1.7; color:var(--muted); }
.help a { color:var(--accent); }
@media (max-width:640px) { h1 { font-size:40px; } h1 em { font-size:26px; } }
`;

const bodyHtml = `<main class="wrap">
  <div class="eyebrow">Pago completado</div>
  <h1>¡Bienvenido a Músicos del 1%! <em>Ya eres parte de la comunidad.</em></h1>
  <div class="rule"></div>
  <ol>
    <li><b>Revisa tu email.</b> En pocos minutos te llega una invitación de Skool al mismo email que usaste para pagar (mira también en spam o promociones).</li>
    <li><b>Acepta la invitación</b> y crea tu cuenta de Skool con ese email.</li>
    <li><b>Preséntate en la comunidad</b>: tu instrumento, desde dónde tocas y qué quieres conseguir este año.</li>
  </ol>
  <a class="cta" href="${SKOOL_URL}">Ir a la comunidad</a>
  <p class="help">¿No te ha llegado la invitación en 15 minutos? Escríbenos a <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> con la captura del pago y te damos acceso a mano.</p>
</main>`;

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;1,300&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
