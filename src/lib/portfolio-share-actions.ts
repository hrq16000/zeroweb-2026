/** Browser-only actions kept out of render/SSR. */
export async function copyPortfolioText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permissions, insecure context or browser restrictions: try legacy copy.
  }

  const focused = document.activeElement as HTMLElement | null;
  const selection = document.getSelection();
  const ranges = selection ? Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i).cloneRange()) : [];
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.cssText = "position:fixed;left:0;top:0;opacity:0;pointer-events:none";
  document.body.append(textarea);
  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    focused?.focus({ preventScroll: true });
    if (selection && ranges.length) {
      selection.removeAllRanges();
      ranges.forEach(range => selection.addRange(range));
    }
  }
}

export async function nativePortfolioShare(data: ShareData): Promise<"shared" | "cancelled" | "unavailable"> {
  try {
    if (typeof navigator.share !== "function" || (navigator.canShare && !navigator.canShare(data))) return "unavailable";
    await navigator.share(data);
    return "shared";
  } catch (error) {
    return (error as { name?: string })?.name === "AbortError" ? "cancelled" : "unavailable";
  }
}
