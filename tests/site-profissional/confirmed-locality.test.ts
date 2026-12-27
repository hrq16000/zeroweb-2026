import { describe, expect, test } from "bun:test";
import {
  availableSharedMunicipality,
  confirmedSharedMunicipality,
  type CampaignMunicipalitySelection,
} from "../../src/lib/site-profissional/selection";

describe("GEO confirmado com catálogo indisponível", () => {
  const place = { id: 4302303, city: "Bom Jesus", state: "RS" };
  test("reutiliza município confirmado, inclusive fora da lista de seis cidades, sem exigir catálogo", () => {
    for (const source of ["manual", "gps"] as const) {
      const selection = { ...place, source };
      expect(confirmedSharedMunicipality(selection)).toEqual(selection);
    }
  });
  test("respeita GPS-first para mera sugestão IP ou solicitação expressa de novo GPS", () => {
    expect(confirmedSharedMunicipality({ ...place, source: "ip" })).toBeNull();
    expect(confirmedSharedMunicipality({ ...place, source: "manual" }, true)).toBeNull();
    expect(availableSharedMunicipality({ ...place, source: "ip" })).toEqual({ ...place, source: "ip" });
  });
  test("não inventa localização e valida a forma do tuplo antes de exibir", () => {
    expect(availableSharedMunicipality(null)).toBeNull();
    expect(availableSharedMunicipality({ ...place, source: "manual", id: 99 })).toBeNull();
    expect(availableSharedMunicipality({ ...place, source: "manual", state: "XX" })).toBeNull();
    expect(availableSharedMunicipality({ ...place, source: "manual", city: " " })).toBeNull();
    expect(availableSharedMunicipality({ ...place, source: "other" } as unknown as CampaignMunicipalitySelection)).toBeNull();
  });
  test("quando catálogo está pronto, recupera a entrada oficial por ID e não inventa entradas ausentes", () => {
    const catalogue = new Map([[place.id, place]]);
    expect(availableSharedMunicipality({ ...place, source: "ip" }, catalogue)).toEqual({ ...place, source: "ip" });
    expect(availableSharedMunicipality({ ...place, source: "ip" }, new Map())).toBeNull();
  });
});
