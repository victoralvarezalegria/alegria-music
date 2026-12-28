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
// the class. Before that the sales page sends people to the registration: signing up is the only option (his call, 2026-12-28).
// English (17:00 to 18:30 UTC): /masterclass-live sends people to the free replay (/watch) afterwards.
// Until that same moment /watch goes the other way, to the live class (his call, 2026-12-28).
// Both use EN_CLASS_ENDS, so the two redirects can never be active together.
const EN_CLASS_ENDS = Date.parse("2027-01-02T18:30:00Z");
const ES_SALES_OPEN = Date.parse("2027-01-05T15:30:00Z");
const SWITCHES: Record<string, { from?: number; until?: number; to: string }> = {
  "/musicos-del-1": { from: ES_SALES_OPEN, to: "/musicos-del-1/unete" },
  "/musicos-del-1/unete": { until: ES_SALES_OPEN, to: "/musicos-del-1" },
  "/masterclass-live": { from: EN_CLASS_ENDS, to: "/watch" },
  "/watch": { until: EN_CLASS_ENDS, to: "/masterclass-live" },
};

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/$/, "") || "/";
  const sw = SWITCHES[path];
  const now = Date.now();
  if (sw && now >= (sw.from ?? 0) && now < (sw.until ?? Infinity)) {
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
