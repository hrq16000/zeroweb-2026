import { getRequest } from "@tanstack/react-start/server";
import { createServerFn } from "@tanstack/react-start";
import type { JkHandoffInput } from "@/components/site/JkDeliciasGourmetPage";

export const prepareJkOrder = createServerFn({ method: "POST" })
  .inputValidator((data: JkHandoffInput) => data)
  .handler(async ({ data }) => {
    const { buildJkHandoff } = await import("./jk-handoff.server");
    const result = buildJkHandoff(data, new URL(getRequest().url).origin);
    const target = new URL(result.redirect);
    if (target.protocol !== "https:" || target.hostname !== "wa.me") throw new Error("Destino inválido.");
    return { ...result, redirect: target.href };
  });
