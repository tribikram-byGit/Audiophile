/**
 * Contact form API route.
 *
 * Handles POST submissions from /contact.
 * - Rate limits by IP (5 requests per 10 minutes).
 * - Validates required fields and email format.
 * - Blocks common injection / header-injection patterns.
 * - Returns JSON responses only (no email is sent from this route).
 */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map(); // ip -> { count, resetTime }

function getIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const real = request.headers.get("x-real-ip");
  if (real) {
    return real;
  }
  return "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  record.count += 1;
  return false;
}

// Patterns used to block XSS, HTML/script injection, and SMTP header injection.
const INJECTION_PATTERNS = [
  /<script\b/gi,
  /javascript:/gi,
  /data:/gi,
  /vbscript:/gi,
  /on\w+\s*=/gi,
  /<!--/gi,
  /SELECT\s+/gi,
  /UNION\s+/gi,
  /DROP\s+/gi,
  /--/g,
  /;/g,
];

function containsInjection(value) {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(value));
}

function sanitize(value) {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/[<>&"']/g, (char) => {
      const map = {
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[char];
    })
    .trim();
}

export async function POST(request) {
  try {
    const ip = getIp(request);
    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch (err) {
      return Response.json({ error: "Invalid request body." }, { status: 400 });
    }

    const { name, email, subject, message } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return Response.json({ error: "Invalid input." }, { status: 400 });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return Response.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 200 ||
      cleanSubject.length > 200 ||
      cleanMessage.length > 5000
    ) {
      return Response.json({ error: "Input too long." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Block SMTP header injection via newlines in header-like fields.
    if (
      /[\r\n]/.test(cleanName) ||
      /[\r\n]/.test(cleanEmail) ||
      /[\r\n]/.test(cleanSubject)
    ) {
      return Response.json(
        { error: "Invalid input detected." },
        { status: 400 }
      );
    }

    // Block script / SQL / HTML injection patterns.
    if (
      containsInjection(cleanName) ||
      containsInjection(cleanEmail) ||
      containsInjection(cleanSubject) ||
      containsInjection(cleanMessage)
    ) {
      return Response.json(
        { error: "Invalid content detected." },
        { status: 400 }
      );
    }

    const sanitized = {
      name: sanitize(cleanName),
      email: sanitize(cleanEmail),
      subject: sanitize(cleanSubject),
      message: sanitize(cleanMessage),
    };

    // In production, hand `sanitized` off to an email service (Resend, SendGrid, SMTP, etc.).
    // For this site the client opens a mailto link after a successful response.

    return Response.json(
      { ok: true, message: "Message received." },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return Response.json({ error: "Server error." }, { status: 500 });
  }
}
