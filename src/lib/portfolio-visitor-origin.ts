/** Use the shared, validated municipality only; never infer a neighborhood. */
export function portfolioVisitorOrigin(location: { city: string; state: string } | null): string[] {
  return location ? [`📍 Sou de ${location.city} · ${location.state}.`] : [];
}
