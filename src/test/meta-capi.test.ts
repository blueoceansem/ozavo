import { webcrypto } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { diagnosticoSchema } from "../lib/diagnostico";
import { buildLeadEvent, enviarLeadMeta, normalizePhone, sha256 } from "../lib/meta-capi.server";

const lead = diagnosticoSchema.parse({
  nome: "Teste",
  escola: "Escola",
  whatsapp: "11988887777",
  email: "ana@example.com",
  alunos: "200 a 500",
  cargo: "Diretor(a)",
  mensalidade: "Até R$ 800",
  meta_event: {
    event_id: "e981b154-d38b-469a-af00-306e5f81c305",
    event_source_url: "https://ozavo.aideepsolutions.com.br/",
  },
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("Meta CAPI", () => {
  it("normaliza contatos, preserva ID e lê os sinais do pedido", async () => {
    vi.stubGlobal("crypto", webcrypto);
    const event = await buildLeadEvent(
      lead,
      new Headers({
        "cf-connecting-ip": "203.0.113.7",
        "user-agent": "Test browser",
        cookie: "_fbp=fb.1.123.456; _fbc=fb.1.123.click",
      }),
    );
    expect(event).toMatchObject({
      event_name: "Lead",
      event_id: lead.meta_event?.event_id,
      action_source: "website",
      user_data: {
        em: [await sha256("ana@example.com")],
        ph: [await sha256("5511988887777")],
        client_ip_address: "203.0.113.7",
        client_user_agent: "Test browser",
        fbp: "fb.1.123.456",
        fbc: "fb.1.123.click",
      },
    });
    expect(JSON.stringify(event)).not.toContain("ana@example.com");
    expect(normalizePhone("+55 (11) 98888-7777")).toBe("5511988887777");
    expect(normalizePhone("123")).toBeUndefined();
  });

  it("não envia sem token e ignora armadilha de spam", async () => {
    vi.stubEnv("META_CAPI_ACCESS_TOKEN", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await enviarLeadMeta(lead, new Headers());
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await buildLeadEvent({ ...lead, trap: "spam" }, new Headers())).toBeUndefined();
  });

  it("envia apenas no servidor e contém falhas do Meta", async () => {
    vi.stubGlobal("crypto", webcrypto);
    vi.stubEnv("META_CAPI_ACCESS_TOKEN", "test-secret");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    await enviarLeadMeta(lead, new Headers());
    expect(fetchMock).toHaveBeenCalledWith(
      "https://graph.facebook.com/v21.0/2088726691828406/events",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({ Authorization: "Bearer test-secret" }),
      }),
    );
    const body = JSON.parse(fetchMock.mock.calls[0]?.[1].body as string);
    expect(body.data[0].event_id).toBe(lead.meta_event?.event_id);
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockRejectedValue(new Error("network failure"));
    await expect(enviarLeadMeta(lead, new Headers())).resolves.toBeUndefined();
  });
});
