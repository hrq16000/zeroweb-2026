import { describe, expect, test } from "bun:test";
import { buildSiteCreationLeadRecord, maskSiteCreationPhone, siteCreationIntakeSchema, SITE_CREATION_PATH, SITE_CREATION_SOURCE } from "./site-creation-contract";

const input = { need:"credibilidade",segment:"Comércio",priority:"Mais clientes",municipality:{id:4125506,city:"São José dos Pinhais",state:"PR",source:"manual"},name:"QA Sintético",phone:"41999990000",consent:true,entry:"recomendador",website:"",attribution:{utm_source:"qa",utm_campaign:"r3"} };
describe("Criação de sites — contrato próprio sem mistura com campanhas",()=>{
  test("valida escolhas, cidade canônica, contato e origem",()=>{
    const valid=siteCreationIntakeSchema.parse(input);
    const record=buildSiteCreationLeadRecord(valid,valid.municipality,"2026-12-31T06:00:00Z");
    expect(record.source).toBe(SITE_CREATION_SOURCE);
    expect(record.landing_page).toBe(SITE_CREATION_PATH);
    expect(record.payload_json.need_id).toBe("credibilidade");
    expect(record.payload_json.geo_location.municipality_ibge_id).toBe(4125506);
    expect(record.payload_json.placement).toBe("recomendador");
    expect(record.utm_campaign).toBe("r3");
    expect("offer_slug" in record).toBe(false);
  });
  for(const change of [{need:"texto aberto"},{segment:"Outro"},{priority:"mensagem"},{phone:"12345"},{consent:false},{entry:"arbitrario"},{website:"spam"},{offer:"site-90-por-ano"},{municipality:{id:0,city:"Curitiba",state:"PR",source:"manual"}}]){
    test("rejeita "+Object.keys(change)[0],()=>expect(siteCreationIntakeSchema.safeParse({...input,...change}).success).toBe(false));
  }
  test("telefone normalizado e mascarado",()=>expect(maskSiteCreationPhone("+55 41 99999-0000")).toBe("(41) 99999-0000"));
});

test("perfil SEO mantém fonte e caminho próprios, sem alterar R3",()=>{
  const valid=siteCreationIntakeSchema.parse(input);
  const at="2026-12-31T06:00:00Z";
  const original=buildSiteCreationLeadRecord(valid,valid.municipality,at);
  expect(original).toEqual(buildSiteCreationLeadRecord(valid,valid.municipality,at,"creation"));
  expect(original.payload_json.need).toBe("Preciso de um site profissional");
  const record=buildSiteCreationLeadRecord(valid,valid.municipality,at,"seo");
  expect(record.source).toBe("seo");expect(record.landing_page).toBe("/servicos/seo");
  expect(record.payload_json.funnel).toBe("seo-r1");
  expect(record.payload_json.need).toBe("Quero fortalecer a autoridade da minha marca");
  expect(record.payload_json.geo_location).toEqual(original.payload_json.geo_location);
  expect(record.utm_campaign).toBe("r3");
  expect(siteCreationIntakeSchema.safeParse({...input,profile:"seo"}).success).toBe(false);
  expect(siteCreationIntakeSchema.safeParse({...input,source:"seo"}).success).toBe(false);
});
