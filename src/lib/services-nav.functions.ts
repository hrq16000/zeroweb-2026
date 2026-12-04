// Server fn pública para navegação (menu, rodapé, destaques da home,
// sitemap, /solucoes). Lê services com flags de visibilidade.
// Solução vs Produto: combo manual `is_solution` + fallback automático
// (price NULL/0). Soluções são EXCLUÍDAS de menu/footer/featured/sitemap
// de serviços — vivem em /solucoes.
import { SOCIAL_MEDIA_SLUG, SOCIAL_MEDIA_CATALOG } from "./social-media-offers";
import { createServerFn } from "@tanstack/react-start";
import { isServiceSolution } from "@/lib/is-solution";
import { getSupabasePublicServer, getSupabaseAdminOptional } from "@/lib/supabase-public.server";
import { canonicalServiceCoverUrl } from "@/lib/service-cover-bindings";
import { serviceCoverFallback } from "@/lib/service-cover-fallback";
import { isKnownLegacyServiceImage } from "@/lib/service-legacy-image-recovery";

export type NavService = {
  slug: string;
  name: string;
  category: string;
  imageUrl: string | null;
  imageAlt: string | null;
  description: string;
  price: number | null;
  pricePeriod: string | null;
};

type Row = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image_path: string | null;
  image_alt: string | null;
  show_in_menu: boolean | null;
  show_in_footer: boolean | null;
  show_in_home_featured: boolean | null;
  show_in_sitemap: boolean | null;
  is_solution: boolean | null;
  price: number | string | null;
  price_period: string | null;
  display_order: number;
};

export const listServicesNav = createServerFn({ method: "GET" }).handler(async () => {
  try {
    // Catálogo público: leitura via chave publicável, protegida pela política
    // `services_public_read_active`. Sem dependência de service role.
    const sbPublic = getSupabasePublicServer();
    if (!sbPublic) throw new Error("supabase public client indisponível");
    // A assinatura de imagens usa o bucket privado; quando a credencial não
    // existe no runtime, a imagem degrada para null em vez de derrubar o menu.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const signer = (await getSupabaseAdminOptional()) as any;
    const { data, error } = await sbPublic
      .from("services")
      .select(
        "slug,name,category,description,image_path,image_alt,show_in_menu,show_in_footer,show_in_home_featured,show_in_sitemap,is_solution,price,price_period,display_order",
      )
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) throw error;
    const rows = ((data ?? []) as unknown as Row[]).map((row) =>
      row.slug === SOCIAL_MEDIA_SLUG ? { ...row, ...SOCIAL_MEDIA_CATALOG } : row,
    );

    // Particiona produtos vs soluções com base na regra unificada.
    const products = rows.filter((r) => !isServiceSolution(r));
    const solutions = rows.filter((r) => isServiceSolution(r));

    const featured = products.filter((r) => r.show_in_home_featured ?? true);
    // Assina imagens só para featured + soluções (cards visuais).
    const toSign = new Set<string>([
      ...featured.map((r) => r.slug),
      ...solutions.map((r) => r.slug),
    ]);
    const signed = await Promise.all(
      rows
        .filter((r) => toSign.has(r.slug) && r.image_path)
        .map(async (r) => {
          let imageUrl: string | null = null;
          try {
            if (!signer) return [r.slug, null] as const;
            const { data: sig } = await signer.storage
              .from("service-images")
              .createSignedUrl(r.image_path as string, 60 * 60 * 24 * 7);
            imageUrl = sig?.signedUrl ?? null;
          } catch {
            imageUrl = null;
          }
          return [r.slug, imageUrl] as const;
        }),
    );
    const signedMap = new Map(signed);

    const toNav = (r: Row): NavService => ({
      slug: r.slug,
      name: r.name,
      category: r.category,
      description: r.description,
      imageUrl:
        isKnownLegacyServiceImage(r.slug, r.image_path)
          ? serviceCoverFallback(r.slug, r.category)
          : signedMap.get(r.slug) ??
        canonicalServiceCoverUrl(r.slug) ??
        (Number(r.price) > 0 ? serviceCoverFallback(r.slug, r.category) : null),
      imageAlt: r.image_alt,
      price: r.price == null || !Number.isFinite(Number(r.price)) ? null : Number(r.price),
      pricePeriod: r.price_period,
    });

    return {
      menu: products.filter((r) => r.show_in_menu ?? true).map(toNav),
      footer: products.filter((r) => r.show_in_footer ?? true).map(toNav),
      homeFeatured: featured.map(toNav),
      sitemap: products.filter((r) => r.show_in_sitemap ?? true).map((r) => r.slug),
      solutions: solutions.map(toNav),
      solutionsSitemap: solutions
        .filter((r) => r.show_in_sitemap ?? true)
        .map((r) => r.slug),
    };
  } catch (err) {
    console.error("[listServicesNav] failed", err);
    return {
      menu: [],
      footer: [],
      homeFeatured: [],
      sitemap: [],
      solutions: [],
      solutionsSitemap: [],
    };
  }
});
