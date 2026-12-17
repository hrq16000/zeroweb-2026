/**
 * Builds width-specific Cloudinary URLs for an existing versioned image.
 * Keeps the asset, format and quality transformations intact.
 */
export function buildCloudinaryResponsiveSrcSet(src: string, widths: readonly number[]): string | undefined {
  if (!src.startsWith("https://res.cloudinary.com/") || !src.includes("/image/upload/")) return undefined;
  if (!Array.isArray(widths) || widths.length === 0 || widths.length > 6
    || widths.some((width, index) => !Number.isSafeInteger(width) || width < 64 || width > 2400
      || (index > 0 && width <= widths[index - 1]))) return undefined;

  const marker = "/image/upload/";
  const markerIndex = src.indexOf(marker);
  const prefix = src.slice(0, markerIndex + marker.length);
  const [pathname, query = ""] = src.slice(markerIndex + marker.length).split("?");
  const segments = pathname.split("/");
  const versionIndex = segments.findIndex((segment) => /^v[0-9]+$/.test(segment));
  if (versionIndex < 0 || versionIndex === segments.length - 1) return undefined;

  const transforms = segments.slice(0, versionIndex);
  const asset = segments.slice(versionIndex);
  const variants = widths.map((width) => {
    let replaced = false;
    const nextTransforms = transforms.map((segment) => {
      if (/(^|,)c_limit,w_[0-9]+(?=,|$)/.test(segment)) {
        replaced = true;
        return segment.replace(/c_limit,w_[0-9]+/, `c_limit,w_${width}`);
      }
      return segment;
    });
    if (!replaced) nextTransforms.unshift(`c_limit,w_${width}`);
    return `${prefix}${[...nextTransforms, ...asset].join("/")}${query ? `?${query}` : ""} ${width}w`;
  });
  return variants.join(", ");
}
