// IBGE, 27/12/2026. Snapshot for selection when the live catalogue is offline.
// https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome
import type { GeoIntelligenceMunicipality as Place } from "@/lib/geo-intelligence-location";
import rows from "./municipios.json";
export const cities: Place[] = rows.map(([id, city, state]) => ({
  id: Number(id),
  city: String(city),
  state: String(state),
}));
export const byId = new Map(cities.map((place) => [place.id, place]));
