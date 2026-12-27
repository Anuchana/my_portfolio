import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Email service is not configured" },
      { status: 500 },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const subject =
    typeof payload.subject === "string" ? payload.subject.trim() : "";

  if (!name || !email || !message) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Invalid email address" }, { status: 400 });
  }

  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return Response.json({ error: "Input too long" }, { status: 400 });
  }

  const resend = new Resend(apiKey);
  const text = subject
    ? `Subject: ${subject}\n\n${message}\n\nFrom: ${name} <${email}>`
    : `${message}\n\nFrom: ${name} <${email}>`;

  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: "shavindaanuchana@gmail.com",
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text,
  });

  return error
    ? Response.json({ error: "Could not send" }, { status: 500 })
    : Response.json({ ok: true });
}
