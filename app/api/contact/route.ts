const subjects: Record<string, string> = {
  project: "Project inquiry",
  collaboration: "Collaboration",
  question: "General question",
  other: "Other",
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.CONTACT_EMAIL;

  if (!apiKey || !from || !recipient) {
    console.error(
      "Contact email is not configured: set the Resend and contact email environment variables.",
    );
    return Response.json(
      { error: "Email delivery is not configured." },
      { status: 503 },
    );
  }

  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!data || typeof data !== "object") {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const fields = data as Record<string, unknown>;
  const { name, email, phone, subject, message } = fields;

  if (
    !isNonEmptyString(name) ||
    name.length > 100 ||
    !isNonEmptyString(email) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (phone !== undefined && typeof phone !== "string") ||
    (typeof phone === "string" && phone.length > 40) ||
    typeof subject !== "string" ||
    !Object.hasOwn(subjects, subject) ||
    !isNonEmptyString(message) ||
    message.length > 1000
  ) {
    return Response.json(
      { error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const text = [
    message.trim(),
    "",
    `From: ${name.trim()}`,
    `Email: ${email.trim()}`,
    phone ? `Phone: ${phone.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      // Avoid leaving the request hanging if Resend is slow or unreachable.
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email.trim(),
        subject: `Portfolio contact: ${subjects[subject]}`,
        text,
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      console.error(`Resend rejected contact email (${response.status}): ${details}`);
      return Response.json(
        { error: "Email delivery failed." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Could not reach Resend to send contact email.", error);
    return Response.json(
      { error: "Email delivery failed." },
      { status: 502 },
    );
  }
}
