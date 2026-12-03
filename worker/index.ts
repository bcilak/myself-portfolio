/**
 * Sitenin sunucu tarafı. Yalnızca /api/* istekleri buraya gelir (wrangler.jsonc → run_worker_first);
 * diğer her şey dist/ içindeki statik dosyalardan sunulur.
 *
 * POST /api/contact: iletişim formundaki talebi CONTACT_TO adresine e-posta olarak iletir.
 * CONTACT_TO, Cloudflare'de Worker'ın gizli değişkeni (secret) olarak tanımlanır; depoda tutulmaz.
 */

interface EmailAddress {
  email: string;
  name: string;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: {
    send(message: {
      to: string;
      from: EmailAddress;
      replyTo?: EmailAddress;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
  CONTACT_TO?: string;
}

/** Bu adresin alan adı Cloudflare Email Sending'e eklenmiş olmalı. */
const FROM: EmailAddress = { email: "form@bariscilak.dev", name: "bariscilak.dev" };

/** Sayfa açıldıktan bu süreden önce gelen gönderimler bot kabul edilir. */
const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 20_000;

const messages = {
  tr: {
    ok: "Teşekkürler, talebiniz ulaştı. En kısa sürede dönüş yapacağım.",
    invalid: "Lütfen adınızı, geçerli bir e-posta adresini ve en az 10 karakterlik bir mesaj yazın.",
    failed: "Talep şu an gönderilemedi. Lütfen WhatsApp’tan ya da info@bariscilak.dev adresinden ulaşın.",
    back: "Siteye dön",
  },
  en: {
    ok: "Thanks, your request has arrived. I’ll get back to you soon.",
    invalid: "Please enter your name, a valid email address and a message of at least 10 characters.",
    failed: "The request could not be sent right now. Please reach me on WhatsApp or at info@bariscilak.dev.",
    back: "Back to the site",
  },
};

type Lang = keyof typeof messages;
type Outcome = "ok" | "invalid" | "failed";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return contact(request, env, url);
    return env.ASSETS.fetch(request);
  },
};

async function contact(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
  }

  // Yalnızca sitenin kendi sayfalarından gelen gönderimler kabul edilir.
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return new Response("Forbidden", { status: 403 });

  const length = Number(request.headers.get("Content-Length") ?? 0);
  if (length > MAX_BODY_BYTES) return new Response("Payload Too Large", { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, "tr", "invalid");
  }

  const field = (key: string) => String(form.get(key) ?? "").trim();
  const lang: Lang = field("lang") === "en" ? "en" : "tr";

  // Botlar: gizli alanı dolduran ya da formu çok hızlı gönderenlere başarılı görünüp mail atılmaz.
  const startedAt = Number(field("t"));
  if (field("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return reply(request, lang, "ok");
  }

  const name = field("name").replace(/\s+/g, " ");
  const email = field("email");
  const message = field("message");
  const valid =
    name.length >= 2 &&
    name.length <= 100 &&
    email.length <= 200 &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) &&
    message.length >= 10 &&
    message.length <= 5000;
  if (!valid) return reply(request, lang, "invalid");

  if (!env.CONTACT_TO) {
    console.error("CONTACT_TO tanımlı değil: talep iletilemedi.");
    return reply(request, lang, "failed", "CONTACT_TO_MISSING");
  }

  const date = new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(new Date());

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: FROM,
      replyTo: { email, name },
      subject: `Siteden yeni talep: ${name.slice(0, 80)}`,
      text: [
        "bariscilak.dev üzerinden yeni bir talep geldi.",
        "",
        `Ad: ${name}`,
        `E-posta: ${email}`,
        `Dil: ${lang === "en" ? "İngilizce" : "Türkçe"}`,
        `Tarih: ${date}`,
        "",
        "Mesaj:",
        message,
        "",
        "Bu maile yanıt verdiğinizde cevabınız doğrudan talep sahibine gider.",
      ].join("\n"),
    });
  } catch (error) {
    const code = (error as { code?: string }).code ?? "";
    console.error("Talep e-postası gönderilemedi", code, error);
    return reply(request, lang, "failed", code || "SEND_FAILED");
  }

  return reply(request, lang, "ok");
}

/**
 * Formu JavaScript ile gönderen sayfaya JSON, JavaScript'siz gönderime basit bir sayfa döner.
 * Gönderim başarısızsa JSON'a gizli bilgi içermeyen bir hata kodu eklenir (ör. E_SENDER_DOMAIN_NOT_AVAILABLE).
 */
function reply(request: Request, lang: Lang, outcome: Outcome, code?: string): Response {
  const status = outcome === "ok" ? 200 : outcome === "invalid" ? 400 : 502;
  const text = messages[lang][outcome];

  if (request.headers.get("Accept")?.includes("application/json")) {
    return Response.json({ ok: outcome === "ok", message: text, ...(code && { code }) }, { status });
  }

  const home = lang === "en" ? "/en#contact" : "/#contact";
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>bariscilak.dev</title><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;color:#14213d"><p>${text}</p><p><a href="${home}">${messages[lang].back}</a></p></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
