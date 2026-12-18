import { z } from "zod";

export const FAIXAS_ALUNOS = ["menos de 200", "200 a 500", "500 a 1.000", "mais de 1.000"] as const;

export const CARGOS = [
  "Mantenedor(a) ou sócio(a)",
  "Diretor(a)",
  "Coordenador(a) ou gestor(a)",
  "Secretaria ou atendimento",
  "Outro",
] as const;

export const FAIXAS_MENSALIDADE = [
  "Até R$ 800",
  "R$ 800 a R$ 1.500",
  "R$ 1.500 a R$ 3.000",
  "R$ 3.000 a R$ 6.000",
  "Acima de R$ 6.000",
] as const;

export const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export const diagnosticoSchema = z.object({
  nome: z.string().trim().min(2).max(120),
  escola: z.string().trim().min(2).max(160),
  // Brazilian numbers: DDD + 8 or 9 digits, optionally prefixed by the country code.
  whatsapp: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(z.string().regex(/^\d{10,13}$/)),
  alunos: z.enum(FAIXAS_ALUNOS),
  email: z.string().trim().max(254).email(),
  cargo: z.enum(CARGOS),
  mensalidade: z.enum(FAIXAS_MENSALIDADE),
  meta_event: z
    .object({
      event_id: z.string().uuid(),
      event_source_url: z
        .string()
        .max(2048)
        .url()
        .refine((url) => url.startsWith("https://") || url.startsWith("http://localhost")),
    })
    .optional(),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).optional(),
  utm_source: z.string().default(""),
  utm_medium: z.string().default(""),
  utm_campaign: z.string().default(""),
  utm_content: z.string().default(""),
});

export type DiagnosticoInput = z.infer<typeof diagnosticoSchema>;
