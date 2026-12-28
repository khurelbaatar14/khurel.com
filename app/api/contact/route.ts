import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { isTopic, topics } from "@/lib/topics";

const escapeHtml = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: NextRequest) {
  const { name, email, message, topic } = await req.json();
  const about = isTopic(topic) ? topics[topic] : topics.other;

  try {
    // Created per request so `next build` doesn't need RESEND_API_KEY.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "khurel.com <contact@khurel.com>",
      to: "khurel@oneplace.hr",
      replyTo: String(email ?? ""),
      subject: `${about}: message from ${String(name ?? "")}`,
      html: `
        <p><strong>About:</strong> ${about}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    // Resend returns a refusal here instead of throwing.
    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] resend error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
