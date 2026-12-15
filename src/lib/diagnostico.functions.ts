import { createServerFn } from "@tanstack/react-start";

import { diagnosticoSchema } from "./diagnostico";
import { salvarPedido } from "./diagnostico.server";

export const enviarDiagnostico = createServerFn({ method: "POST" })
  .inputValidator((d) => diagnosticoSchema.parse(d))
  .handler(async ({ data }) => salvarPedido(data));
