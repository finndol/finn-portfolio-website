/** Serves the static site and handles the contact form at POST /api/contact. */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: {
    send(message: {
      to: string;
      from: string;
      subject: string;
      text: string;
      replyTo?: string;
    }): Promise<{ messageId: string }>;
  };
  /** Inbox that receives messages. Must be a verified destination address in Cloudflare. */
  CONTACT_TO?: string;
  /** Sender address on the onboarded sending domain. */
  CONTACT_FROM?: string;
}

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const field = (form: FormData, name: string, max: number) => {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

async function contact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);

  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ ok: false, error: "origin" }, 403);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }

  /* Bots fill every field; people never see this one. Pretend it worked. */
  if (field(form, "website", 200)) return json({ ok: true });

  const name = field(form, "name", 200);
  const email = field(form, "email", 320);
  const company = field(form, "company", 200);
  const source = field(form, "source", 300);
  const message = field(form, "message", 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "invalid" }, 400);
  }
  if (!env.EMAIL || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ ok: false, error: "not-configured" }, 503);
  }

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: env.CONTACT_FROM,
      replyTo: email,
      subject: `Website enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "-"}`,
        `Found me via: ${source || "-"}`,
        "",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("contact send failed", (error as { code?: string }).code ?? error);
    return json({ ok: false, error: "send" }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname === "/api/contact") return contact(request, env);
    return env.ASSETS.fetch(request);
  },
};
