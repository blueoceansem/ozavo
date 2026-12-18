import { notifyOwner } from "@lovable.dev/email-js";

import type { DiagnosticoInput } from "./diagnostico";

export async function salvarPedido(data: DiagnosticoInput): Promise<{ ok: boolean }> {
  const { nome, escola, whatsapp, alunos, email, cargo, mensalidade, trap } = data;
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin
    .from("diagnostico_pedidos")
    .insert({ id, nome, escola, whatsapp, alunos });
  if (error) {
    console.error("diagnostico insert failed", error.message);
    return { ok: false };
  }
  const webhook = process.env["OZAVO_LEADS_WEBHOOK_URL"]?.trim();
  if (!webhook) {
    console.error("Ozavo: OZAVO_LEADS_WEBHOOK_URL não configurada", { id });
  } else {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome, escola, whatsapp, email, cargo, alunos, mensalidade,
          site: trap ?? "",
          utm_source: data.utm_source,
          utm_medium: data.utm_medium,
          utm_campaign: data.utm_campaign,
          utm_content: data.utm_content,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        console.error("Ozavo: o Make rejeitou o pedido", { id, status: response.status });
      }
    } catch (error) {
      console.error("Ozavo: falha na conexão com o Make", {
        id,
        tipo: error instanceof Error ? error.name : "erro desconhecido",
      });
    }
  }

  if (!trap) {
    await notifyOwner(
      {
        subject: "Novo pedido de demonstração Ozavo",
        text: `Nome: ${nome}\nEscola: ${escola}\nWhatsApp: ${whatsapp}\nAlunos: ${alunos}\nE-mail: ${email}\nCargo: ${cargo}\nMensalidade média: ${mensalidade}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `diagnostico-${id}` },
    ).catch(() => console.error("Ozavo: falha ao enviar notificação do pedido", id));
  }

  return { ok: true };
}
