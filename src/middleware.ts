import { NextResponse, type NextRequest } from "next/server";

// Geo flag for the cookie banner (2026-09-17). Vercel stamps the visitor's country on every
// request (x-vercel-ip-country). Visitors from countries where tracking needs opt-in consent
// (EU/EEA, UK, Switzerland) get va_geo=consent and see the banner; everyone else gets
// va_geo=free and the trackers load without one. Unknown country (local dev) = consent.
const CONSENT_COUNTRIES = new Set([
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE",
  "IS","LI","NO","GB","CH",
]);

// Live classes: English Saturday 2 January 2027, Spanish Tuesday 5 January 2027. Each registration page switches by itself:
// Spanish (15:00 UTC): /musicos-del-1 sends people to the sales page from 15:30 UTC, during
// the class. The sales page itself is always open.
// English (17:00 to 18:30 UTC): /masterclass-live sends people to the free replay (/watch) afterwards.
const SWITCHES: Record<string, { at: number; to: string }> = {
  "/musicos-del-1": { at: Date.parse("2027-01-05T15:30:00Z"), to: "/musicos-del-1/unete" },
  "/masterclass-live": { at: Date.parse("2027-01-02T18:30:00Z"), to: "/watch" },
};

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/$/, "") || "/";
  const sw = SWITCHES[path];
  if (sw && Date.now() >= sw.at) {
    const url = req.nextUrl.clone();
    url.pathname = sw.to;
    const r = NextResponse.redirect(url, 307);
    r.headers.set("Cache-Control", "no-store");
    return r;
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
