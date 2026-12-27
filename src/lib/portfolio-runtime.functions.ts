import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { PORTFOLIO_RUNTIME_VISUAL_FIXTURES } from "@/lib/portfolio-runtime-visual-fixtures";
import {
  sanitizePortfolioRuntimeRow,
  type PortfolioRuntimeOverrides,
  type PortfolioRuntimeRow,
} from "@/lib/portfolio-runtime";

/**
 * Leitura pública (sem sessão) dos overrides administráveis de um projeto.
 *
 * Só devolve campos já sanitizados por `sanitizePortfolioRuntimeRow`: nada de
 * destinatário de funil, telefone, e-mail ou coluna interna. Qualquer falha
 * devolve `null` para o SSR nunca quebrar a página do cliente.
 */
export const getPortfolioRuntimeOverrides = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z
      .object({ slug: z.string().trim().min(1).max(120).regex(/^[a-z0-9][a-z0-9-]*$/), visualFixture: z.boolean().optional() })
      .parse(data),
  )
  .handler(async ({ data }): Promise<PortfolioRuntimeOverrides | null> => {
    if (data.visualFixture && process.env.PORTFOLIO_RUNTIME_VISUAL_FIXTURES === "1") {
      const fixture = PORTFOLIO_RUNTIME_VISUAL_FIXTURES[data.slug];
      return fixture ? sanitizePortfolioRuntimeRow(data.slug, fixture) : null;
    }
    // O runtime versionado continua válido sem credencial administrativa.
    // Preview/CI não deve tentar abrir cliente service-role inexistente.
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const fields = [
            "slug",
            "client_key",
            "display_name",
            "seo_title",
            "seo_description",
            "seo_keywords",
            "canonical_url",
            "logo_url",
            "hero_image_url",
            "hero_headline",
            "hero_subheadline",
            "social_image_url",
            "social_version",
            "cta_label",
            "share_copy",
            "gallery",
            "brand_colors",
            "lifecycle_status",
            "published",
            "archived_at",
            "content_version",
            "motion_settings",
            "seo_schema",
      ].join(",");
      const load = (columns: string) => supabaseAdmin
        .from("portfolio_client_settings")
        .select(columns)
        .eq("slug", data.slug)
        .maybeSingle();
      const result = await load(fields + ",reference_visible");
      const { data: row, error } = result.error?.message.includes("reference_visible")
        ? await load(fields)
        : result;
      if (error || !row) return null;
      return sanitizePortfolioRuntimeRow(data.slug, row as unknown as PortfolioRuntimeRow);
    } catch {
      return null;
    }
  });

/** Overrides públicos de visibilidade, sem expor conteúdo ou dados operacionais. */
export const getPortfolioReferenceVisibilityOverrides = createServerFn({ method: "GET" })
  .handler(async (): Promise<Record<string, boolean>> => {
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return {};
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data, error } = await supabaseAdmin
        .from("portfolio_client_settings")
        .select("slug,reference_visible")
        .limit(1000)
        .overrideTypes<Array<{ slug: string; reference_visible: boolean | null }>, { merge: false }>();
      if (error) throw new Error(error.message);
      const { default: catalog } = await import("@/config/portfolio-catalog.json");
      const known = new Set<string>(catalog.map((item) => item.slug));
      return Object.fromEntries(
        (data ?? [])
          .filter((row) => known.has(row.slug) && typeof row.reference_visible === "boolean")
          .map((row: any) => [row.slug, row.reference_visible]),
      );
    } catch {
      return {};
    }
  });
