import { z } from "zod";

export const FAIXAS_ALUNOS = ["menos de 200", "200 a 500", "500 a 1.000", "mais de 1.000"] as const;

export const diagnosticoSchema = z.object({
  nome: z.string().trim().min(2).max(120),
  escola: z.string().trim().min(2).max(160),
  // Brazilian numbers: DDD + 8 or 9 digits, optionally prefixed by the country code.
  whatsapp: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(z.string().regex(/^\d{10,13}$/)),
  alunos: z.enum(FAIXAS_ALUNOS),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).optional(),
});

export type DiagnosticoInput = z.infer<typeof diagnosticoSchema>;
