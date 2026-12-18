import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  CARGOS,
  FAIXAS_ALUNOS,
  FAIXAS_MENSALIDADE,
  UTM_FIELDS,
  diagnosticoSchema,
  type DiagnosticoInput,
} from "@/lib/diagnostico";
import { enviarDiagnostico } from "@/lib/diagnostico.functions";
import { pushDataLayer } from "@/lib/tracking";

const fieldClass =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-shadow focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/30";

function formatWhatsapp(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function readCampaign() {
  const query = new URLSearchParams(window.location.search);
  const hasCampaign = UTM_FIELDS.some((field) => query.has(field));

  return Object.fromEntries(
    UTM_FIELDS.map((field) => {
      const value = query.get(field) ?? "";
      try {
        if (hasCampaign) window.sessionStorage.setItem(`ozavo:${field}`, value);
        else return [field, window.sessionStorage.getItem(`ozavo:${field}`) ?? ""];
      } catch {
        // The URL remains available when browser storage is disabled.
      }
      return [field, value];
    }),
  );
}

export function DiagnosticForm() {
  const [nome, setNome] = useState("");
  const [escola, setEscola] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [alunos, setAlunos] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [mensalidade, setMensalidade] = useState("");
  const [trap, setTrap] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    readCampaign();
  }, []);

  const enviar = useServerFn(enviarDiagnostico);
  const mutation = useMutation({
    mutationFn: (variables: { data: DiagnosticoInput }) => enviar(variables),
    onSuccess: (res, variables) => {
      if (!res.ok) {
        setErro("Não foi possível enviar. Tente novamente.");
        return;
      }
      if (!variables.data.trap) {
        const { utm_source, utm_medium, utm_campaign, utm_content } = variables.data;
        pushDataLayer({
          event: "lead_ozavo",
          form_name: "demonstracao_ozavo",
          event_id: variables.data.meta_event?.event_id,
          utm_source,
          utm_medium,
          utm_campaign,
          utm_content,
        });
        const { fbq } = window as Window & {
          fbq?: (
            command: "track",
            event: "Lead",
            parameters: Record<string, never>,
            options: { eventID: string },
          ) => void;
        };
        if (variables.data.meta_event) {
          fbq?.("track", "Lead", {}, { eventID: variables.data.meta_event.event_id });
        }
      }
    },
    onError: () => setErro("Não foi possível enviar. Tente novamente."),
  });

  const enviado = mutation.isSuccess && mutation.data.ok;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    setErro(null);
    const parsed = diagnosticoSchema.safeParse({
      nome,
      escola,
      whatsapp,
      alunos,
      email,
      cargo,
      mensalidade,
      trap,
      ...readCampaign(),
    });
    if (!parsed.success) {
      const campo = parsed.error.issues[0]?.path[0];
      setErro(
        campo === "whatsapp"
          ? "Informe um WhatsApp com DDD."
          : campo === "email"
            ? "Informe um e-mail válido."
            : campo === "alunos"
              ? "Selecione quantos alunos a escola tem."
              : "Preencha todos os campos.",
      );
      return;
    }
    mutation.mutate({
      data: {
        ...parsed.data,
        meta_event: {
          event_id: crypto.randomUUID(),
          event_source_url: window.location.href,
        },
      },
    });
  }

  if (enviado) {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-3xl bg-card p-8 text-center shadow-panel"
      >
        <span className="relative flex size-16 items-center justify-center rounded-2xl bg-brand-action text-primary-foreground shadow-glow">
          <span className="pulse-ring absolute inset-0 rounded-2xl bg-primary/40" aria-hidden />
          <CheckCircle2 className="relative size-8" />
        </span>
        <p className="text-xl font-semibold text-foreground">Pedido enviado</p>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Um especialista fala com você pelo WhatsApp para entender a sua escola. Sem compromisso.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-card p-6 shadow-panel sm:p-8"
      aria-label="Pedido de demonstração"
    >
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <label htmlFor="nome" className="text-sm font-medium text-foreground">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            autoComplete="name"
            required
            maxLength={120}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="escola" className="text-sm font-medium text-foreground">
            Nome da escola
          </label>
          <input
            id="escola"
            name="escola"
            autoComplete="organization"
            required
            maxLength={160}
            value={escola}
            onChange={(e) => setEscola(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="whatsapp" className="text-sm font-medium text-foreground">
            WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="(00) 00000-0000"
            value={whatsapp}
            onChange={(e) => setWhatsapp(formatWhatsapp(e.target.value))}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="alunos" className="text-sm font-medium text-foreground">
            Quantos alunos a escola tem?
          </label>
          <div className="relative">
            <select
              id="alunos"
              name="alunos"
              required
              value={alunos}
              onChange={(e) => setAlunos(e.target.value)}
              className={`${fieldClass} appearance-none pr-10`}
            >
              <option value="" disabled>
                Selecione
              </option>
              {FAIXAS_ALUNOS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
          </div>
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>
        {[
          { name: "cargo", label: "Cargo", options: CARGOS, value: cargo, setValue: setCargo },
          {
            name: "mensalidade",
            label: "Mensalidade média",
            options: FAIXAS_MENSALIDADE,
            value: mensalidade,
            setValue: setMensalidade,
          },
        ].map(({ name, label, options, value, setValue }) => (
          <div key={name} className="grid gap-1.5">
            <label htmlFor={name} className="text-sm font-medium text-foreground">
              {label}
            </label>
            <div className="relative">
              <select
                id={name}
                name={name}
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={`${fieldClass} appearance-none pr-10`}
              >
                <option value="" disabled>
                  Selecione
                </option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
            </div>
          </div>
        ))}

        {/* hidden field: people leave it empty */}
        <div className="hidden" aria-hidden>
          <label htmlFor="site">Site</label>
          <input
            id="site"
            name="site"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>

        {erro ? (
          <p role="alert" className="text-sm font-medium text-destructive">
            {erro}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="group mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand-action px-8 text-base font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 disabled:translate-y-0 disabled:opacity-70"
        >
          {mutation.isPending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
          Quero minha demonstração
          {mutation.isPending ? null : (
            <ArrowRight
              className="size-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          )}
        </button>
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          Um especialista fala com você pelo WhatsApp para entender a sua escola. Sem compromisso.
        </p>
      </div>
    </form>
  );
}
