import { describe, expect, it } from "vitest";

import { diagnosticoSchema } from "@/lib/diagnostico";

const base = {
  nome: "Ana Souza",
  escola: "Colégio Horizonte",
  whatsapp: "(11) 98888-7777",
  alunos: "200 a 500",
  email: "ana@example.com",
  cargo: "Diretor(a)",
  mensalidade: "Até R$ 800",
};

describe("pedido de diagnóstico", () => {
  it("aceita um pedido completo e guarda o WhatsApp só com dígitos", () => {
    expect(diagnosticoSchema.parse(base).whatsapp).toBe("11988887777");
  });

  it("recusa WhatsApp incompleto", () => {
    expect(diagnosticoSchema.safeParse({ ...base, whatsapp: "9888-7777" }).success).toBe(false);
  });

  it("só aceita as quatro faixas de alunos da copy", () => {
    for (const alunos of ["menos de 200", "200 a 500", "500 a 1.000", "mais de 1.000"]) {
      expect(diagnosticoSchema.safeParse({ ...base, alunos }).success).toBe(true);
    }
    expect(diagnosticoSchema.safeParse({ ...base, alunos: "5.000" }).success).toBe(false);
  });

  it("exige nome e nome da escola", () => {
    expect(diagnosticoSchema.safeParse({ ...base, nome: "" }).success).toBe(false);
    expect(diagnosticoSchema.safeParse({ ...base, escola: " " }).success).toBe(false);
  });
});
