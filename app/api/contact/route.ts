import { NextRequest, NextResponse } from "next/server";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  botcheck?: unknown;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent honeypot filter for automated bots
  if (typeof body.botcheck === "string" && body.botcheck.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thanks for reaching out! We received your message.",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!email || email.length > 180 || !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 3 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message (at least 3 characters)." },
      { status: 400 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Support relay is awaiting server configuration (WEB3FORMS_ACCESS_KEY).",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        access_key: accessKey,
        subject: `NetGit Support & Feedback — ${name}`,
        from_name: "NetGit Support Form",
        name,
        email,
        replyto: email,
        message,
      }),
    });

    const data = (await upstream.json().catch(() => null)) as {
      success?: boolean;
    } | null;

    if (!upstream.ok || !data?.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not deliver your message right now. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent! Thanks for reaching out—we'll reply soon.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Network timeout while sending message. Please try again.",
      },
      { status: 504 }
    );
  }
}
