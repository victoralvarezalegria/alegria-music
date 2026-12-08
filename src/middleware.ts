import { NextResponse, type NextRequest } from "next/server";

// Geo flag for the cookie banner (2026-09-17). Vercel stamps the visitor's country on every
// request (x-vercel-ip-country). Visitors from countries where tracking needs opt-in consent
// (EU/EEA, UK, Switzerland) get va_geo=consent and see the banner; everyone else gets
// va_geo=free and the trackers load without one. Unknown country (local dev) = consent.
const CONSENT_COUNTRIES = new Set([
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE",
  "IS","LI","NO","GB","CH",
]);

// Músicos del 1% launch (2026-12-09): the sales page /musicos-del-1/unete opens at 22:30 Bangkok
// (15:30 UTC), during the Spanish masterclass. From then on /musicos-del-1 sends people to it.
// Before then, on the live domain, /unete sends people back to the masterclass page.
// Vercel preview URLs always show /unete, so it can be reviewed before launch.
const ES_SALES_OPEN_UTC = Date.parse("2026-12-09T15:30:00Z");
const ES_LANDING = "/musicos-del-1";
const ES_SALES = "/musicos-del-1/unete";

function isLiveDomain(host: string) {
  return /(^|\.)alegriamusic\.net$/i.test(host.split(":")[0]);
}

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/$/, "") || "/";
  if (path === ES_LANDING || path === ES_SALES) {
    const open = Date.now() >= ES_SALES_OPEN_UTC;
    const to = path === ES_LANDING && open ? ES_SALES
      : path === ES_SALES && !open && isLiveDomain(req.headers.get("host") || "") ? ES_LANDING
      : null;
    if (to) {
      const url = req.nextUrl.clone();
      url.pathname = to;
      const r = NextResponse.redirect(url, 307);
      r.headers.set("Cache-Control", "no-store");
      return r;
    }
  }
  const res = NextResponse.next();
  if (!req.cookies.get("va_geo")) {
    const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
    const flag = !country || CONSENT_COUNTRIES.has(country) ? "consent" : "free";
    res.cookies.set("va_geo", flag, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }
  return res;
}

export const config = { matcher: ["/((?!api/|_next/|.*\\..*).*)"] };
