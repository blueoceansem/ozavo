import { isIP } from "node:net";

import type { DiagnosticoInput } from "./diagnostico";

const ENDPOINT = "https://graph.facebook.com/v21.0/2088726691828406/events";

export async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return /^55\d{10,11}$/.test(digits) ? digits : undefined;
}

function readCookie(headers: Headers, name: string) {
  const raw = headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
  if (!raw) return undefined;
  try {
    const value = decodeURIComponent(raw);
    return value.length <= 500 && /^fb\.\d+\.\d+\./.test(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

export async function buildLeadEvent(data: DiagnosticoInput, headers: Headers) {
  if (!data.meta_event || data.trap) return undefined;
  const phone = normalizePhone(data.whatsapp);
  const ip = (
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0] ||
    ""
  ).trim();
  const userAgent = headers.get("user-agent");
  const fbp = readCookie(headers, "_fbp");
  const fbc = readCookie(headers, "_fbc");
  return {
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: data.meta_event.event_id,
    action_source: "website",
    event_source_url: data.meta_event.event_source_url,
    user_data: {
      em: [await sha256(data.email.trim().toLowerCase())],
      ...(phone ? { ph: [await sha256(phone)] } : {}),
      ...(isIP(ip) ? { client_ip_address: ip } : {}),
      ...(userAgent ? { client_user_agent: userAgent } : {}),
      ...(fbp ? { fbp } : {}),
      ...(fbc ? { fbc } : {}),
    },
  };
}

export async function enviarLeadMeta(data: DiagnosticoInput, headers: Headers) {
  // No token or event metadata: keep the existing form and browser Pixel working.
  const token = process.env["META_CAPI_ACCESS_TOKEN"]?.trim();
  if (!token || !data.meta_event || data.trap) return;
  try {
    const event = await buildLeadEvent(data, headers);
    if (!event) return;
    const testCode = process.env["META_CAPI_TEST_EVENT_CODE"]?.trim();
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ data: [event], ...(testCode ? { test_event_code: testCode } : {}) }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      // Do not log the token, contact details, cookies or Meta's response body.
      console.error("Ozavo: Meta CAPI rejeitou o evento", {
        event_id: event.event_id,
        status: response.status,
      });
    }
  } catch {
    // A tracking error must not turn a saved lead into a failed form submission.
    console.error("Ozavo: falha ao enviar evento Meta CAPI", {
      event_id: data.meta_event.event_id,
    });
  }
}
