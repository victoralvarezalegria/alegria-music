// POST /api/subscribe   { email, firstName, phone, source? }
// 2026-10-24: phone is required on both forms (Timo); it goes on the standard
// AC phone field, same rule as /api/waitlist (7 to 20 digits, + - ( ) . space).
// Ported from victor-site-handoff/funnel/api/subscribe.js. Same validation,
// same status codes, same JSON shapes: the pages read `ok`, `error`, `contactId`.
//
// source: omitted / anything else -> LIVE registration (/masterclass-live).
//         List "Registered for Webinar", whose automation "Masterclass LIVE"
//         sends the join link + countdown emails.
// source: "ondemand" -> the evergreen /watch page. List "Automated Masterclass
//         Leads" + its tag. Deliberately NOT the live list: those contacts
//         already have the replay and must never get "we start in 30 minutes".
//
// source: "es" -> /musicos-del-1, the Spanish LIVE masterclass (Tue 5 Jan 2027).
//         Never on the English lists: their automations send English emails and
//         the English join link. 2026-12-03: the contact is ALWAYS subscribed first
//         to list ES_LIST_ID (9, "waitlist") with status 1, BEFORE the tags.
//         Then tagged ES_TAG_NAME and ES_LANG_TAG_NAME (found or created by name).
//         Lists 5, 8 and 10 are forbidden for this flow (FORBIDDEN_ES_LISTS).
// source: "es-replay" -> the replay gate on /musicos-del-1/unete (2026-12-10).
//         Email only (phone optional). Same Spanish list 9, but tagged
//         ES_REPLAY_TAG_NAME + "ES", never the live-masterclass tag, so the
//         Zoom reminder automation never fires for replay viewers.
//
// The API key lives ONLY in Vercel env vars. It must never be inlined into a
// page: anything in the page source is readable by every visitor, and an AC key
// grants full account access (contacts, campaigns, exports).
//
// 2026-09-11: attribution leg. recordConversion writes the lead row (cc_persons,
// cc_visitor_person_links, cc_conversions) keyed on the visitor id the form
// carries. It runs IN PARALLEL with the ActiveCampaign calls and is awaited
// before the response goes out (Vercel freezes the function the moment the
// response is sent, so fire-and-forget would never finish). It never changes
// the reply: a sign-up is confirmed by ActiveCampaign, not by us managing to
// write an attribution row.

import { recordConversion } from "@/lib/tracking/convert.js";

const AC_URL = process.env.AC_URL; // https://<account>.api-us1.com
const AC_KEY = process.env.AC_KEY; // Settings > Developer > API Key
const AC_LIST_ID = process.env.AC_LIST_ID; // numeric id: "Registered for Webinar"
const AC_TAG_ID = process.env.AC_TAG_ID; // numeric id: "Masterclass Registrant" (optional)
const AC_ONDEMAND_LIST_ID = process.env.AC_ONDEMAND_LIST_ID; // "Automated Masterclass Leads"
const AC_ONDEMAND_TAG_ID = process.env.AC_ONDEMAND_TAG_ID; // "Automated Masterclass Lead" (optional)
const ES_LIST_ID = 9; // AC list "waitlist": every Spanish registrant goes here, before tagging
const FORBIDDEN_ES_LISTS = new Set([5, 8, 10]); // never add Spanish registrants to these
// One new tag per live class: a contact who already has the tag of an earlier class would
// not start the automation again. Change both for every new date (EN 2 January, ES 5 January 2027 now).
const ES_TAG_NAME = "Masterclass ES · 2027-01-05";
const LIVE_TAG_NAME = "Masterclass EN · 2027-01-02";
const ES_LANG_TAG_NAME = "ES";
const ES_REPLAY_TAG_NAME = "Músicos del 1% · Repetición ES";

// Talks to a third-party API on every call, so it must never be prerendered.
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { email?: string; firstName?: string; phone?: string; source?: string; vid?: unknown; eventId?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const email = (body.email || "").trim();
  const firstName = (body.firstName || "").trim();
  const phone = String(body.phone == null ? "" : body.phone).trim().slice(0, 40);
  const source = (body.source || "").trim().toLowerCase();
  const onDemand = source === "ondemand";
  const replay = source === "es-replay";
  const spanish = source === "es" || replay;
  const listId = spanish ? String(ES_LIST_ID) : onDemand ? AC_ONDEMAND_LIST_ID : AC_LIST_ID;
  const tagId = spanish ? undefined : onDemand ? AC_ONDEMAND_TAG_ID : AC_TAG_ID;
  // Attribution fields. Both optional: a visitor with JS disabled or a blocked
  // /api/t/init still gets their sign-up saved, they just arrive as 'direct'.
  // String() before trim: a crafted body can send a number, an array or an
  // object here, and a malformed tracking field must never lose a lead.
  const vid = String(body.vid == null ? "" : body.vid).trim();
  const eventId = String(body.eventId == null ? "" : body.eventId).trim();

  // Enforced here as well as in the browser: client-side validation is a UX
  // nicety that anyone can bypass with a devtools fetch.
  if (!isValidEmail(email)) {
    return Response.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (!phone && !replay) {
    return Response.json({ ok: false, error: "missing_phone" }, { status: 400 });
  }
  if (phone && !isValidPhone(phone)) {
    return Response.json({ ok: false, error: "invalid_phone" }, { status: 400 });
  }
  if (!AC_URL || !AC_KEY || (!listId && !spanish)) {
    // An on-demand sign-up with no AC_ONDEMAND_LIST_ID fails here on purpose:
    // falling back to the live list would fire the countdown at a replay viewer.
    console.error("subscribe: missing AC env vars", { onDemand });
    return Response.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const headers = { "Api-Token": AC_KEY, "Content-Type": "application/json" };

  // The attribution leg starts now and is collected right before each reply,
  // so it costs no extra wall-clock time on top of the AC round trips.
  const attribution = recordConversion({
    vid,
    email,
    firstName,
    type: "lead",
    source: "form",
    eventUuid: eventId,
    meta: { list: replay ? "es-replay" : spanish ? "es" : onDemand ? "ondemand" : "live" },
    req: request,
  });
  const attributionStatus = async () => {
    try {
      const at = await attribution;
      return (at && at.status) || "skipped";
    } catch (e) {
      console.error("subscribe: attribution failed", e instanceof Error ? e.message : e);
      return "error";
    }
  };

  try {
    // 1) Create or update the contact. sync is idempotent, so a repeat
    //    registration updates rather than erroring on a duplicate.
    const syncRes = await fetch(`${AC_URL}/api/3/contact/sync`, {
      method: "POST",
      headers,
      body: JSON.stringify({ contact: phone ? { email, firstName, phone } : { email, firstName } }),
    });
    const syncJson = await syncRes.json();
    const contactId = syncJson?.contact?.id;

    if (!contactId) {
      console.error("subscribe: contact/sync failed", JSON.stringify(syncJson).slice(0, 500));
      await attributionStatus();
      return Response.json({ ok: false, error: "contact_sync_failed" }, { status: 502 });
    }

    // Spanish leads: list 9 FIRST (status 1), then the two tags by name.
    if (spanish) {
      let listed = false;
      if (FORBIDDEN_ES_LISTS.has(ES_LIST_ID)) {
        console.error("subscribe(es): refusing forbidden list", ES_LIST_ID);
      } else {
        const listRes = await fetch(`${AC_URL}/api/3/contactLists`, {
          method: "POST",
          headers,
          body: JSON.stringify({ contactList: { list: ES_LIST_ID, contact: Number(contactId), status: 1 } }),
        });
        listed = listRes.ok;
        if (!listRes.ok) console.error("subscribe(es): contactLists failed", listRes.status, (await listRes.text()).slice(0, 300));
      }
      let tagged = false;
      for (const name of [replay ? ES_REPLAY_TAG_NAME : ES_TAG_NAME, ES_LANG_TAG_NAME]) {
        const esTagId = await findOrCreateTag(headers, name);
        if (!esTagId) continue;
        const tagRes = await fetch(`${AC_URL}/api/3/contactTags`, {
          method: "POST",
          headers,
          body: JSON.stringify({ contactTag: { contact: Number(contactId), tag: Number(esTagId) } }),
        });
        if (tagRes.ok) tagged = true;
        else console.error("subscribe(es): contactTags failed", name, tagRes.status);
      }
      const attributionResult = await attributionStatus();
      if (!tagged && !listed) {
        // The contact exists in AC, but nothing marks it as a Spanish registrant.
        return Response.json({ ok: false, error: "es_tag_failed", contactId }, { status: 502 });
      }
      return Response.json({ ok: true, contactId, tagged, list: listed ? ES_LIST_ID : null, attribution: attributionResult });
    }

    // 2) Subscribe to the list. status 1 = subscribed.
    const listRes = await fetch(`${AC_URL}/api/3/contactLists`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        contactList: { list: Number(listId), contact: Number(contactId), status: 1 },
      }),
    });

    if (!listRes.ok) {
      const txt = await listRes.text();
      console.error("subscribe: contactLists failed", listRes.status, txt.slice(0, 500));
      // The contact exists, so report partial success rather than losing the lead.
      await attributionStatus();
      return Response.json(
        { ok: false, error: "list_subscribe_failed", contactId },
        { status: 502 },
      );
    }

    // 3) Tag the contact so registrations stay trackable independent of list
    //    membership. Optional: a missing tag id skips this leg, and a tag
    //    failure never blocks the registration.
    let tagged = false;
    if (tagId) {
      const tagRes = await fetch(`${AC_URL}/api/3/contactTags`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          contactTag: { contact: Number(contactId), tag: Number(tagId) },
        }),
      });
      tagged = tagRes.ok;
      if (!tagRes.ok) {
        const txt = await tagRes.text();
        console.error("subscribe: contactTags failed", tagRes.status, txt.slice(0, 300));
      }
    }

    // Live class only: the dated tag that starts the emails of this class.
    if (!onDemand) {
      const liveTagId = await findOrCreateTag(headers, LIVE_TAG_NAME);
      const liveTagRes = liveTagId && await fetch(`${AC_URL}/api/3/contactTags`, {
        method: "POST",
        headers,
        body: JSON.stringify({ contactTag: { contact: Number(contactId), tag: Number(liveTagId) } }),
      });
      if (!liveTagRes || !liveTagRes.ok) console.error("subscribe(live): dated tag failed", LIVE_TAG_NAME);
    }

    const attributionResult = await attributionStatus();
    return Response.json({ ok: true, contactId, tagged, list: Number(listId), attribution: attributionResult });
  } catch (err) {
    console.error("subscribe: unexpected", err);
    await attributionStatus();
    return Response.json({ ok: false, error: "unexpected" }, { status: 500 });
  }
}

export async function GET() {
  return Response.json(
    { ok: false, error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}

async function findOrCreateTag(headers: Record<string, string>, name: string): Promise<string | null> {
  try {
    const res = await fetch(`${AC_URL}/api/3/tags?search=${encodeURIComponent(name)}&limit=100`, { headers });
    const json = await res.json();
    const hit = (json?.tags || []).find((t: { tag?: string; id?: string }) => t.tag === name);
    if (hit?.id) return String(hit.id);
    const created = await fetch(`${AC_URL}/api/3/tags`, {
      method: "POST",
      headers,
      body: JSON.stringify({ tag: { tag: name, tagType: "contact", description: name === ES_LANG_TAG_NAME ? "Spanish-speaking contact" : name === ES_REPLAY_TAG_NAME ? "Watched the Spanish masterclass replay (/musicos-del-1/unete)" : name === LIVE_TAG_NAME ? "Registered for the English live masterclass (/masterclass-live)" : "Registered for the Spanish live masterclass (/musicos-del-1)" } }),
    });
    const cj = await created.json();
    return cj?.tag?.id ? String(cj.tag.id) : null;
  } catch (e) {
    console.error("subscribe(es): tag lookup failed", e instanceof Error ? e.message : e);
    return null;
  }
}

function isValidPhone(v: string): boolean {
  // Digits, spaces, +, -, (, ), dot. 7 to 20 digits. International audience.
  const digits = v.replace(/\D/g, "");
  return /^[+\d\s().-]+$/.test(v) && digits.length >= 7 && digits.length <= 20;
}

function isValidEmail(v: string): boolean {
  // Deliberately stricter than a@b.c: requires a real TLD.
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(v) && v.length <= 254;
}
