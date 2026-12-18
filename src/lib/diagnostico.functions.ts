import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { diagnosticoSchema } from "./diagnostico";
import { salvarPedido } from "./diagnostico.server";
import { enviarLeadMeta } from "./meta-capi.server";

export const enviarDiagnostico = createServerFn({ method: "POST" })
  .inputValidator((d) => diagnosticoSchema.parse(d))
  .handler(async ({ data }) => {
    const result = await salvarPedido(data);
    if (result.ok && !data.trap && data.meta_event) {
      await enviarLeadMeta(data, getRequest().headers);
    }
    return result;
  });
