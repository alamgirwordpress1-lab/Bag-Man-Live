// src/app/api/contact/route.ts
//
// Server-side proxy for Contact Form 7 submissions.
// Browser -> this route (same origin, no CORS) -> WordPress CF7 REST endpoint.
// Running server-side also lets us send a real User-Agent, which avoids the
// SiteGround bot-protection 403 we hit on plain server requests.

import { NextResponse } from "next/server";

const API_BASE = process.env.WORDPRESS_API_URL!; // .../wp-json/wp/v2
const CF7_FORM_ID = process.env.CF7_FORM_ID!; // e.g. "42"

// WORDPRESS_API_URL ends in /wp/v2 — CF7 lives on a different namespace,
// so strip back to /wp-json and append the CF7 path.
const CF7_ENDPOINT = `${API_BASE.replace(/\/wp\/v2\/?$/, "")}/contact-form-7/v1/contact-forms/${CF7_FORM_ID}/feedback`;

export async function POST(request: Request) {
  try {
    const incoming = await request.formData();

    // CF7 requires this field; any unique string works.
    const outgoing = new FormData();
    for (const [key, value] of incoming.entries()) {
      outgoing.append(key, value);
    }
    outgoing.append("_wpcf7_unit_tag", `wpcf7-f${CF7_FORM_ID}-o1`);

    const res = await fetch(CF7_ENDPOINT, {
      method: "POST",
      body: outgoing, // do NOT set Content-Type — fetch sets the multipart boundary
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; NextJSApp/1.0; +https://omhelp.co.uk/alamgir)",
      },
      cache: "no-store",
    });

    const text = await res.text();

    if (!res.ok) {
      console.error("CF7 submit failed:", res.status, text);
      return NextResponse.json(
        { status: "error", message: "Could not reach the form service." },
        { status: 502 },
      );
    }

    // CF7 returns: { status, message, invalid_fields: [...] }
    // status is one of: mail_sent | validation_failed | mail_failed | spam | acceptance_missing
    const data = JSON.parse(text);

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { status: "error", message: "Something went wrong. Please call us instead." },
      { status: 500 },
    );
  }
}
