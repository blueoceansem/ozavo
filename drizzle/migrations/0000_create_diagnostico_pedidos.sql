CREATE TABLE public.diagnostico_pedidos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  escola text NOT NULL,
  whatsapp text NOT NULL,
  alunos text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX diagnostico_pedidos_created_at_idx ON public.diagnostico_pedidos (created_at DESC);
GRANT ALL ON public.diagnostico_pedidos TO service_role;
ALTER TABLE public.diagnostico_pedidos ENABLE ROW LEVEL SECURITY;