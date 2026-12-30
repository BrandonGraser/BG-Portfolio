export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 415 });
  }
  const data = await request.json().catch(() => null);
  const field = (name: string): string =>
    typeof data?.[name] === "string" ? data[name].trim() : "";

  if (field("website")) return new Response(null, { status: 204 });
  const first = field("first-name");
  const last = field("last-name");
  const email = field("email");
  const company = field("company");
  const message = field("message");
  if (!first || !last || !message || first.length > 100 || last.length > 100 ||
      company.length > 200 || message.length > 5000 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(null, { status: 400 });
  }

  const url = new URL("/contact", request.url).href;
  try {
    const response = await fetch("https://formsubmit.co/ajax/brandongraser@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: url },
      body: JSON.stringify({
        name: first + " " + last, email, company, message,
        _subject: "Portfolio inquiry", _url: url,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (/activat|confirm your email/i.test(result.message ?? "")) {
      return Response.json({ activationRequired: true }, { status: 503 });
    }
    if (response.ok && String(result.success) === "true") {
      return new Response(null, { status: 204 });
    }
  } catch {
    // The form preserves the visitor's message if the provider is unavailable.
  }
  return new Response(null, { status: 502 });
}
