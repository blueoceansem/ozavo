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
  const webhook = process.env.OZAVO_LEADS_WEBHOOK_URL;
  const encaminhamentos: Promise<unknown>[] = [];
  if (!trap) encaminhamentos.push(
    notifyOwner(
      {
        subject: "Novo pedido de demonstração Ozavo",
        text: `Nome: ${nome}\nEscola: ${escola}\nWhatsApp: ${whatsapp}\nAlunos: ${alunos}\nE-mail: ${email}\nCargo: ${cargo}\nMensalidade média: ${mensalidade}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `diagnostico-${id}` },
    ).catch(() => console.error("Ozavo: falha ao enviar notificação do pedido", id)),
  );

  if (webhook) {
    encaminhamentos.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, escola, whatsapp, email, cargo, alunos, mensalidade, site: trap ?? "" }),
        signal: AbortSignal.timeout(5000),
      })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
        })
        .catch(() => console.error("Ozavo: falha ao encaminhar pedido à planilha", id)),
    );
  }

  await Promise.all(encaminhamentos);
  return { ok: true };
}
