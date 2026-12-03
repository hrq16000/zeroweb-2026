import { createServerFn } from "@tanstack/react-start";
import type { JkHandoffInput } from "@/components/site/JkDeliciasGourmetPage";

export const prepareJkOrder = createServerFn({ method: "POST" })
  .inputValidator((data: JkHandoffInput) => data)
  .handler(async ({ data }) => {
    const { buildJkHandoff } = await import("./jk-handoff.server");
    return buildJkHandoff(data);
  });
