import { notifyOwner } from "@lovable.dev/email-js";

import type { DiagnosticoInput } from "./diagnostico";

export async function salvarPedido(data: DiagnosticoInput): Promise<{ ok: boolean }> {
  const { nome, escola, whatsapp, alunos, trap } = data;
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin
    .from("diagnostico_pedidos")
    .insert({ id, nome, escola, whatsapp, alunos });
  if (error) {
    console.error("diagnostico insert failed", error.message);
    return { ok: false };
  }
  if (trap) return { ok: true }; // a bot: stored, not emailed

  await notifyOwner(
    {
      subject: "Novo pedido de diagnóstico Ozavo",
      text: `Nome: ${nome}\nEscola: ${escola}\nWhatsApp: ${whatsapp}\nAlunos: ${alunos}`,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `diagnostico-${id}` },
  );
  return { ok: true };
}
