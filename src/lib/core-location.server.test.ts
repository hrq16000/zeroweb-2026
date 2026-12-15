import {afterEach,describe,expect,it,vi} from "vitest";
import {
  resolveCoreGeoIntelligenceMunicipality,
  searchCoreGeoIntelligenceMunicipalityOptions,
} from "./core-location.server";

const env={
  CORE_LOCATION_ENABLED:"true",
  CORE_API_ORIGIN:"https://ecosistema-servicos-core.vercel.app",
  CORE_PORTAL_TOKEN:"a".repeat(43),
  CORE_API_BYPASS:"b".repeat(32),
};
const municipality={id:4106902,city:"Curitiba",state:"PR"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{
  status,headers:{"content-type":"application/json"},
});

afterEach(()=>vi.unstubAllEnvs());

describe("0WEB shared core location connector",()=>{
  it("stays local when the feature flag is disabled",async()=>{
    const fetcher=vi.fn<typeof fetch>();
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",fetcher,{
      ...env,CORE_LOCATION_ENABLED:"false",
    })).toBeNull();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("sends only city and UF and accepts a canonical IBGE result",async()=>{
    const fetcher=vi.fn<typeof fetch>().mockResolvedValue(reply({
      apiVersion:"v1",schemaVersion:1,portal:"0web",source:"IBGE",municipality,
    }));
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",fetcher,env)).toEqual(municipality);
    const [url,options]=fetcher.mock.calls[0];
    expect(String(url)).toBe("https://ecosistema-servicos-core.vercel.app/api/v1/location?city=Curitiba&state=PR");
    expect(options?.method).toBe("GET");
    expect(options?.headers).toMatchObject({
      Authorization:"Bearer "+env.CORE_PORTAL_TOKEN,
      "x-vercel-protection-bypass":env.CORE_API_BYPASS,
    });
    expect(options?.body).toBeUndefined();
  });

  it("rejects another portal, mismatched UF and malformed payload",async()=>{
    const fetcher=vi.fn<typeof fetch>()
      .mockResolvedValueOnce(reply({apiVersion:"v1",schemaVersion:1,portal:"encontre-um-tecnico",source:"IBGE",municipality}))
      .mockResolvedValueOnce(reply({apiVersion:"v1",schemaVersion:1,portal:"0web",source:"IBGE",municipality:{...municipality,state:"SP"}}))
      .mockResolvedValueOnce(reply({apiVersion:"v1",schemaVersion:1,portal:"0web",source:"IBGE",municipality:{...municipality,id:"bad"}}));
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",fetcher,env)).toBeNull();
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",fetcher,env)).toBeNull();
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",fetcher,env)).toBeNull();
  });

  it("uses the shared search only for the authenticated portal and exact UF",async()=>{
    const fetcher=vi.fn<typeof fetch>().mockResolvedValue(reply({
      apiVersion:"v1",schemaVersion:1,portal:"0web",source:"IBGE",municipalities:[municipality],
    }));
    expect(await searchCoreGeoIntelligenceMunicipalityOptions("Curitiba","PR",fetcher,env)).toEqual([municipality]);
  });

  it("falls back locally when the core is unavailable or configuration is incomplete",async()=>{
    const offline=vi.fn<typeof fetch>().mockRejectedValue(new Error("offline"));
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",offline,env)).toBeNull();
    expect(await resolveCoreGeoIntelligenceMunicipality("Curitiba","PR",offline,{
      CORE_LOCATION_ENABLED:"true",
      CORE_API_ORIGIN:env.CORE_API_ORIGIN,
    })).toBeNull();
  });
});
