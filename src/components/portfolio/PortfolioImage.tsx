import type { ImgHTMLAttributes } from "react";
import { usePortfolioRuntime } from "@/components/portfolio/PortfolioRuntimeContext";
import { buildCloudinaryResponsiveSrcSet } from "@/lib/cloudinary-responsive-image";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  alt: string;
  /** Marca a imagem como candidata a LCP: sem lazy e com fetchpriority alto. */
  priority?: boolean;
  /**
   * Larguras disponíveis do mesmo arquivo (ex.: [480, 960, 1440]).
   * Só use quando as variantes `nome-480.webp` existirem de verdade —
   * caso contrário deixe vazio e o navegador usa o arquivo único.
   */
  widths?: number[];
  /** Base path for generated variants of the original src; preserves src and managed overrides. */
  responsiveBase?: string;
  /** Responsive Cloudinary widths; each candidate is generated from the same versioned asset. */
  cloudinaryWidths?: number[];
  sizes?: string;
  /**
   * Campo administrável correspondente. Quando o admin salva um override
   * válido para o projeto, ele substitui `src`; caso contrário o valor
   * original do componente continua valendo (nunca renderiza vazio).
   */
  managedField?: "logoUrl" | "heroImageUrl" | "socialImage";
};

function variantSrc(src: string, width: number): string {
  return src.replace(/(\.[a-z0-9]+)(\?.*)?$/i, `-${width}$1$2`);
}

/**
 * Imagem padrão dos projetos `/portfolio/:slug`.
 *
 * Aplica automaticamente lazy loading, decoding assíncrono, prioridade
 * correta para o LCP e `srcset`/`sizes` responsivos quando há variantes.
 * Use sempre este componente em vez de `<img>` cru nesses projetos.
 */
export function PortfolioImage({
  src,
  alt,
  priority = false,
  widths,
  responsiveBase,
  cloudinaryWidths,
  sizes = "(min-width: 1024px) 960px, 100vw",
  managedField,
  loading,
  decoding: requestedDecoding,
  ...rest
}: Props) {
  const runtime = usePortfolioRuntime();
  const override = managedField ? runtime?.[managedField] : undefined;
  const managedSrc = typeof override === "string" && override.trim() ? override : src;
  const isManaged = managedSrc !== src;
  const cloudinarySrcSet = !isManaged && cloudinaryWidths
    ? buildCloudinaryResponsiveSrcSet(managedSrc, cloudinaryWidths)
    : undefined;
  const srcSet = !isManaged
    ? cloudinarySrcSet ?? (widths && widths.length > 0
      ? widths.map((w) => `${variantSrc(responsiveBase ?? managedSrc, w)} ${w}w`).join(", ")
      : undefined)
    : undefined;

  return (
    <img
      src={managedSrc}
      alt={alt}
      data-portfolio-managed-field={managedField}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      loading={priority ? "eager" : loading ?? "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={requestedDecoding ?? (priority ? "sync" : "async")}
      {...rest}
    />
  );
}
