/**
 * Admin dos projetos de /portfolio/:slug.
 *
 * Reutiliza a tabela já existente public.portfolio_client_settings (mesma que
 * alimenta /app/metadados e o sitemap) — nenhuma segunda fonte de verdade é
 * criada. O seed versionado (src/config/portfolio-admin-seed.json) fornece a
 * estrutura e os valores herdados; o banco guarda apenas o que foi editado.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { COMMERCIAL_HISTORY_FIELD, COMMERCIAL_STAGES } from "@/lib/portfolio-commercial-intelligence";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  ADMIN_EDITABLE_FIELDS,
  SEED_PROJECTS,
  containsPublicContact,
  diffAgainstSeed,
  isSafeAssetPath,
  mergeProject,
  seedBySlug,
  UPLOAD_PUBLIC_PREFIX,
  type AdminOverrides,
  type MergedProject,
} from "@/lib/portfolio-admin";
import {
  managedStatus,
  sanitizeManagedProject,
  type ManagedProject,
} from "@/lib/portfolio-managed";

/* eslint-disable @typescript-eslint/no-explicit-any */

const BUCKET = "portfolio-admin";

async function assertAdmin(userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const [{ data: isAdmin }, { data: isSuper }] = await Promise.all([
    supabaseAdmin.rpc("has_role", { _user_id: userId, _role: "admin" }),
    supabaseAdmin.rpc("is_super_admin", { _uid: userId }),
  ]);
  if (!isAdmin && !isSuper) throw new Error("Acesso restrito a administradores.");
  return supabaseAdmin as any;
}

async function loadRows(admin: any): Promise<Map<string, AdminOverrides>> {
  const { data, error } = await admin
    .from("portfolio_client_settings")
    .select("*")
    .limit(500);
  if (error) throw new Error(error.message);
  const map = new Map<string, AdminOverrides>();
  for (const row of (data ?? []) as any[]) map.set(row.slug || row.client_key, row);
  return map;
}

function mergeAll(rows: Map<string, AdminOverrides>): MergedProject[] {
  return SEED_PROJECTS.map((seed) => mergeProject(seed, rows.get(seed.slug) ?? null));
}

type AdminListProject = MergedProject & { projectKind: "registry" | "managed" };

function managedToAdminProject(project: ManagedProject): AdminListProject {
  const status = managedStatus(project);
  return {
    slug: project.slug,
    clientKey: project.clientKey,
    projectKind: "managed",
    structure: {
      componentFile: "PortfolioManagedRenderer",
      routeFile: "src/routes/portfolio.$slug.tsx",
      assetsDir: project.heroImageUrl.split("/").slice(0, -1).join("/"),
      ctaMode: "managed_funnel",
      hasCta: Boolean(project.ctaLabel),
      hasCustomComponent: true,
      hasOwnDescription: Boolean(project.seoDescription),
      requiresComponent: false,
    },
    displayName: project.displayName,
    segment: project.segment,
    city: project.city,
    state: project.state,
    summary: project.summary,
    seoTitle: project.seoTitle,
    seoDescription: project.seoDescription,
    seoKeywords: project.seoKeywords,
    canonicalUrl: project.canonicalUrl,
    logoUrl: project.logoUrl,
    heroImageUrl: project.heroImageUrl,
    heroHeadline: project.heroHeadline,
    heroSubheadline: project.heroSubheadline,
    socialImageUrl: project.socialImage,
    socialVersion: project.socialVersion,
    ctaLabel: project.ctaLabel,
    shareCopy: project.shareCopy,
    gallery: project.gallery.map((item) => item.url),
    brandColors: project.brandColors,
    lifecycleStatus: project.lifecycle === "ready" ? "draft" : project.lifecycle,
    published: project.published,
    referenceVisible: true,
    contentVersion: project.contentVersion,
    updatedAt: null,
    archivedAt: null,
    imported: true,
    conformance: {
      status: status.blockers.length > 0 ? "LEGACY" : status.issues.length > 0 ? "PARTIAL" : "COMPLETE",
      issues: status.issues.map((issue) => issue.code) as MergedProject["conformance"]["issues"],
      blocking: status.blockers.map((issue) => issue.code) as MergedProject["conformance"]["blocking"],
    },
  };
}

/** Lista projetos versionados e projetos gerenciados, sem reclassificar registros legados órfãos. */
export const listPortfolioAdminProjects = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const admin = await assertAdmin(context.userId);
    const rows = await loadRows(admin);
    const registryProjects: Array<AdminListProject & { driftFromSeed: string[] }> = mergeAll(rows).map((p) => ({
      ...p,
      projectKind: "registry",
      driftFromSeed: diffAgainstSeed(seedBySlug(p.slug)!, p),
    }));
    const registrySlugs = new Set(registryProjects.map((project) => project.slug));
    const managedProjects = Array.from(rows.values())
      .filter((row) => (row as AdminOverrides & { project_kind?: string }).project_kind === "managed")
      .map(sanitizeManagedProject)
      .filter((project): project is ManagedProject => Boolean(project))
      .filter((project) => !registrySlugs.has(project.slug))
      .map((project) => ({ ...managedToAdminProject(project), driftFromSeed: [] }));
    const projects = [...registryProjects, ...managedProjects].sort((a, b) =>
      a.displayName.localeCompare(b.displayName, "pt-BR"),
    );
    const { enrichCommercialIntelligence } = await import("@/lib/portfolio-commercial-intelligence.server");
    const { intelligence, sources } = await enrichCommercialIntelligence(admin, projects, rows);
    return {
      projects: projects.map((project) => ({
        ...project,
        intelligence: intelligence.get(project.slug)!,
      })),
      intelligenceSources: sources,
      summary: {
        total: projects.length,
        complete: projects.filter((p) => p.conformance.status === "COMPLETE").length,
        partial: projects.filter((p) => p.conformance.status === "PARTIAL").length,
        legacy: projects.filter((p) => p.conformance.status === "LEGACY").length,
        imported: projects.filter((p) => p.imported).length,
        archived: projects.filter((p) => p.lifecycleStatus === "archived").length,
        hidden: projects.filter((p) => !p.referenceVisible).length,
      },
    };
  });

/**
 * Registro explícito do operador no histórico privado existente.
 * Não altera publicação, conteúdo, destino ou CRM de leads.
 */
export const recordPortfolioCommercialStage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    slug: z.string().min(1).max(120).regex(/^[a-z0-9_-]+$/),
    stage: z.enum(COMMERCIAL_STAGES),
    expectedEventId: z.string().uuid().nullable(),
  }).parse(input))
  .handler(async ({ context, data }) => {
    const admin = await assertAdmin(context.userId);
    const rows = await loadRows(admin);
    const seed = seedBySlug(data.slug);
    const raw = rows.get(data.slug);
    const managed = !seed && (raw as (AdminOverrides & { project_kind?: string }) | undefined)?.project_kind === "managed"
      ? sanitizeManagedProject(raw) : null;
    const clientKey = seed?.clientKey ?? managed?.clientKey;
    if (!clientKey) throw new Error("Projeto não encontrado.");
    const registryMatches = SEED_PROJECTS.filter((p) => p.clientKey === clientKey);
    const managedMatches = [...rows.values()].filter((row) =>
      (row as AdminOverrides & { project_kind?: string }).project_kind === "managed" &&
      row.client_key === clientKey && !seedBySlug(row.slug ?? ""));
    if (registryMatches.length + managedMatches.length !== 1) {
      throw new Error("Vínculo comercial ambíguo. Nenhum registro foi gravado.");
    }
    const { data: latest, error: readError } = await admin.from("portfolio_client_settings_history")
      .select("id,new_value").eq("client_key", clientKey).eq("field", COMMERCIAL_HISTORY_FIELD)
      .order("created_at", { ascending: false }).order("id", { ascending: false }).limit(1).maybeSingle();
    if (readError) throw new Error("Histórico comercial indisponível.");
    if ((latest?.id ?? null) !== data.expectedEventId) {
      throw new Error("O registro comercial mudou. Atualize o painel antes de gravar.");
    }
    if (latest?.new_value === data.stage) return { ok: true as const };
    const { data: saved, error } = await admin.from("portfolio_client_settings_history").insert({
      client_key: clientKey, field: COMMERCIAL_HISTORY_FIELD,
      old_value: latest?.new_value ?? null, new_value: data.stage, actor: context.userId,
    }).select("id").single();
    if (error || !saved?.id) throw new Error("Não foi possível confirmar a gravação do registro comercial.");
    return { ok: true as const };
  });

/** Detalhe de um projeto + histórico auditável. */
export const getPortfolioAdminProject = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ slug: z.string().trim().min(1).max(120) }).parse(data))
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    const seed = seedBySlug(data.slug);
    if (!seed) throw new Error("Projeto inexistente no registry.");
    const { data: row } = await admin
      .from("portfolio_client_settings")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    const { data: history } = await admin
      .from("portfolio_client_settings_history")
      .select("id, client_key, field, old_value, new_value, created_at")
      .eq("client_key", seed.clientKey)
      .order("created_at", { ascending: false })
      .limit(60);
    const project = mergeProject(seed, row ?? null);
    return {
      project,
      seed,
      driftFromSeed: diffAgainstSeed(seed, project),
      history: (history ?? []) as any[],
    };
  });

/**
 * Importa os projetos dos registries para o banco (idempotente).
 * Só grava linhas que ainda não existem; nunca sobrescreve edição feita no admin.
 */
export const importPortfolioAdminProjects = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const admin = await assertAdmin(context.userId);
    const rows = await loadRows(admin);
    const { error: visibilityError } = await admin.from("portfolio_client_settings").select("reference_visible").limit(0);
    const created: string[] = [];
    const skipped: string[] = [];

    for (const seed of SEED_PROJECTS) {
      if (rows.has(seed.slug)) {
        skipped.push(seed.slug);
        continue;
      }
      const { error } = await admin.from("portfolio_client_settings").upsert(
        {
          client_key: seed.clientKey,
          slug: seed.slug,
          display_name: seed.title,
          segment: seed.segment,
          city: seed.city,
          state: seed.state,
          summary: seed.summary,
          seo_title: seed.title,
          seo_description: seed.summary,
          canonical_url: `https://0web.com.br/portfolio/${seed.slug}`,
          logo_url: seed.icon,
          hero_image_url: seed.image,
          social_image_url: seed.socialImage,
          social_version: seed.socialVersion,
          share_copy: seed.shareCopy,
          gallery: seed.gallery,
          published: seed.published,
          ...(visibilityError ? {} : { reference_visible: seed.referenceVisible !== false }),
          lifecycle_status: seed.published ? "published" : "imported",
          source_snapshot: seed,
          updated_by: context.userId,
        },
        { onConflict: "client_key" },
      );
      if (error) throw new Error(`${seed.slug}: ${error.message}`);
      created.push(seed.slug);
    }

    const after = await loadRows(admin);
    const merged = mergeAll(after);
    const drift = merged
      .map((p) => ({ slug: p.slug, diffs: diffAgainstSeed(seedBySlug(p.slug)!, p) }))
      .filter((d) => d.diffs.length > 0);

    return { created, skipped, total: SEED_PROJECTS.length, drift };
  });

const saveSchema = z.object({
  slug: z.string().trim().min(1).max(120),
  expectedVersion: z.number().int().min(0),
  values: z.object({
    display_name: z.string().trim().max(160).optional(),
    segment: z.string().trim().max(60).optional(),
    city: z.string().trim().max(80).optional(),
    state: z.string().trim().max(4).optional(),
    summary: z.string().trim().max(600).optional(),
    seo_title: z.string().trim().max(160).optional(),
    seo_description: z.string().trim().max(400).optional(),
    seo_keywords: z.string().trim().max(400).optional(),
    canonical_url: z.string().trim().max(300).optional(),
    logo_url: z.string().trim().max(300).optional(),
    hero_image_url: z.string().trim().max(300).optional(),
    hero_headline: z.string().trim().max(160).optional(),
    hero_subheadline: z.string().trim().max(300).optional(),
    social_image_url: z.string().trim().max(300).optional(),
    social_version: z.string().trim().max(40).optional(),
    cta_label: z.string().trim().max(60).optional(),
    share_copy: z.string().trim().max(2000).optional(),
    gallery: z.array(z.string().trim().max(300)).max(30).optional(),
    brand_colors: z.record(z.string(), z.string().trim().max(40)).optional(),
  }),
});

const ASSET_FIELDS = ["logo_url", "hero_image_url", "social_image_url"] as const;

/** Salva alterações (rascunho) com controle de concorrência e histórico campo a campo. */
export const savePortfolioAdminProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => saveSchema.parse(data))
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    const seed = seedBySlug(data.slug);
    if (!seed) throw new Error("Projeto inexistente no registry.");

    // Validação de segurança/privacidade antes de qualquer escrita.
    for (const [field, value] of Object.entries(data.values)) {
      if (typeof value === "string" && containsPublicContact(value)) {
        throw new Error(
          `Campo "${field}" contém contato operacional. Contatos ficam apenas no funil, no servidor.`,
        );
      }
    }
    for (const field of ASSET_FIELDS) {
      const value = data.values[field];
      if (value && !isSafeAssetPath(value)) {
        throw new Error(`Campo "${field}" deve apontar para um asset interno do projeto.`);
      }
    }
    for (const item of data.values.gallery ?? []) {
      if (!isSafeAssetPath(item)) throw new Error("Galeria só aceita assets internos.");
    }

    const { data: existing } = await admin
      .from("portfolio_client_settings")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();

    const currentVersion = Number(existing?.content_version ?? 0);
    if (existing && currentVersion !== data.expectedVersion) {
      throw new Error(
        "Este projeto foi alterado por outra pessoa. Recarregue a tela antes de salvar.",
      );
    }

    const patch: Record<string, unknown> = {
      updated_by: context.userId,
      updated_at: new Date().toISOString(),
      content_version: currentVersion + 1,
    };
    const history: Array<Record<string, unknown>> = [];

    for (const field of ADMIN_EDITABLE_FIELDS) {
      const next = (data.values as Record<string, unknown>)[field];
      if (next === undefined) continue;
      const prev = existing ? (existing as any)[field] : undefined;
      const prevText = typeof prev === "string" ? prev : JSON.stringify(prev ?? null);
      const nextText = typeof next === "string" ? next : JSON.stringify(next);
      if (prevText === nextText) continue;
      patch[field] = next;
      history.push({
        client_key: seed.clientKey,
        field,
        old_value: prev === undefined ? null : prevText.slice(0, 2000),
        new_value: nextText.slice(0, 2000),
        actor: context.userId,
      });
    }

    if (!existing) {
      patch.lifecycle_status = "draft";
      patch.published = false;
      patch.source_snapshot = seed;
    } else if (existing.lifecycle_status === "imported") {
      patch.lifecycle_status = existing.published ? "published" : "draft";
    }

    const { data: saved, error } = await admin
      .from("portfolio_client_settings")
      .upsert({ client_key: seed.clientKey, slug: seed.slug, ...patch }, { onConflict: "client_key" })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    if (history.length) {
      await admin.from("portfolio_client_settings_history").insert(history);
    }

    return {
      project: mergeProject(seed, saved),
      savedFields: history.map((h) => String(h.field)),
    };
  });

/** Publica / despublica. Ação separada do salvar, com sincronização de sitemap. */
export const setPortfolioAdminPublication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ slug: z.string().trim().min(1).max(120), published: z.boolean() }).parse(data),
  )
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    const seed = seedBySlug(data.slug);
    if (!seed) throw new Error("Projeto inexistente no registry.");

    const { data: existing } = await admin
      .from("portfolio_client_settings")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();

    const merged = mergeProject(seed, existing ?? null);
    if (data.published && merged.conformance.blocking.length > 0) {
      throw new Error(
        `Publicação bloqueada pela conformidade: ${merged.conformance.blocking.join(", ")}`,
      );
    }
    if (existing?.lifecycle_status === "archived" && data.published) {
      throw new Error("Projeto arquivado. Restaure antes de publicar.");
    }

    const { data: saved, error } = await admin
      .from("portfolio_client_settings")
      .upsert(
        {
          client_key: seed.clientKey,
          slug: seed.slug,
          published: data.published,
          lifecycle_status: data.published ? "published" : "draft",
          content_version: Number(existing?.content_version ?? 0) + 1,
          updated_by: context.userId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "client_key" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);

    await admin.from("portfolio_client_settings_history").insert({
      client_key: seed.clientKey,
      field: "published",
      old_value: String(Boolean(existing?.published)),
      new_value: String(data.published),
      actor: context.userId,
    });

    const { syncPortfolioSitemapAndIndexing } = await import("@/lib/portfolio-sitemap.server");
    await syncPortfolioSitemapAndIndexing(admin, data.published ? [seed.slug] : []);

    return { project: mergeProject(seed, saved) };
  });

/** Oculta/restaura somente a descoberta pública, sem despublicar ou arquivar a página. */
export const setPortfolioAdminReferenceVisibility = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ slug: z.string().trim().min(1).max(120), visible: z.boolean() }).parse(data),
  )
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    const seed = seedBySlug(data.slug);
    if (!seed) throw new Error("Projeto inexistente no registry.");

    const { data: existing, error: readError } = await admin
      .from("portfolio_client_settings")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (readError) throw new Error(readError.message);

    const { error: visibilityError } = await admin.from("portfolio_client_settings").select("reference_visible").limit(0);
    if (visibilityError) throw new Error("O controle de visibilidade ainda está indisponível no painel.");
    const current = typeof existing?.reference_visible === "boolean"
      ? existing.reference_visible
      : seed.referenceVisible !== false;
    if (current === data.visible) return { project: mergeProject(seed, existing ?? null) };

    const { data: saved, error } = await admin
      .from("portfolio_client_settings")
      .upsert(
        {
          client_key: seed.clientKey,
          slug: seed.slug,
          reference_visible: data.visible,
          ...(existing ? {} : {
            published: seed.published,
            lifecycle_status: seed.published ? "published" : "imported",
          }),
          content_version: Number(existing?.content_version ?? 0) + 1,
          updated_by: context.userId,
          updated_at: new Date().toISOString(),
          ...(existing ? {} : { source_snapshot: seed }),
        },
        { onConflict: "client_key" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);

    const { error: historyError } = await admin.from("portfolio_client_settings_history").insert({
      client_key: seed.clientKey,
      field: "reference_visible",
      old_value: String(current),
      new_value: String(data.visible),
      actor: context.userId,
    });
    if (historyError) throw new Error(historyError.message);

    const { syncPortfolioSitemapAndIndexing } = await import("@/lib/portfolio-sitemap.server");
    await syncPortfolioSitemapAndIndexing(admin, [seed.slug]);

    return { project: mergeProject(seed, saved) };
  });

/** Arquiva (nunca apaga) ou restaura um projeto. */
export const setPortfolioAdminArchived = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ slug: z.string().trim().min(1).max(120), archived: z.boolean() }).parse(data),
  )
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    const seed = seedBySlug(data.slug);
    if (!seed) throw new Error("Projeto inexistente no registry.");

    const { data: existing } = await admin
      .from("portfolio_client_settings")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();

    const { data: saved, error } = await admin
      .from("portfolio_client_settings")
      .upsert(
        {
          client_key: seed.clientKey,
          slug: seed.slug,
          lifecycle_status: data.archived ? "archived" : "draft",
          published: data.archived ? false : Boolean(existing?.published),
          archived_at: data.archived ? new Date().toISOString() : null,
          content_version: Number(existing?.content_version ?? 0) + 1,
          updated_by: context.userId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "client_key" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);

    await admin.from("portfolio_client_settings_history").insert({
      client_key: seed.clientKey,
      field: "lifecycle_status",
      old_value: String(existing?.lifecycle_status ?? "imported"),
      new_value: data.archived ? "archived" : "draft",
      actor: context.userId,
    });

    if (data.archived) {
      const { syncPortfolioSitemapAndIndexing } = await import("@/lib/portfolio-sitemap.server");
      await syncPortfolioSitemapAndIndexing(admin, []);
    }

    return { project: mergeProject(seed, saved) };
  });

const uploadSchema = z.object({
  slug: z.string().trim().min(1).max(120),
  kind: z.enum(["logo", "hero", "social", "gallery"]),
  fileName: z.string().trim().min(1).max(120),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  /** Conteúdo em base64 puro (sem data: prefix). Limite 4 MB. */
  base64: z.string().min(16).max(6_000_000),
});

/** Upload validado de asset do projeto. Bucket privado, servido por rota pública controlada. */
export const uploadPortfolioAdminAsset = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => uploadSchema.parse(data))
  .handler(async ({ data, context }) => {
    const admin = await assertAdmin(context.userId);
    if (!seedBySlug(data.slug)) throw new Error("Projeto inexistente no registry.");

    const bytes = Buffer.from(data.base64, "base64");
    if (bytes.byteLength === 0) throw new Error("Arquivo vazio.");
    if (bytes.byteLength > 4 * 1024 * 1024) throw new Error("Arquivo acima de 4 MB.");

    const ext = data.contentType.split("/")[1].replace("jpeg", "jpg");
    const safeName = data.fileName
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/, "")
      .replace(/[^a-z0-9-]+/g, "-")
      .slice(0, 60);
    const objectPath = `${data.slug}/${data.kind}-${Date.now()}-${safeName || "asset"}.${ext}`;

    const { error } = await admin.storage
      .from(BUCKET)
      .upload(objectPath, bytes, { contentType: data.contentType, upsert: false });
    if (error) throw new Error(error.message);

    return { url: `${UPLOAD_PUBLIC_PREFIX}/${objectPath}`, path: objectPath };
  });
