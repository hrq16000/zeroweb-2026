import { expect,test } from "bun:test";
import { completeSiteCreationIntake, type SiteCreationIntakeDeps } from "./site-creation-intake";
const input={need:"credibilidade",segment:"Comércio",priority:"Mais clientes",municipality:{id:4125506,city:"São José dos Pinhais",state:"PR",source:"manual" as const},name:"QA Sintético",phone:"41999990000",consent:true,entry:"recomendador",website:"",attribution:{utm_campaign:"synthetic"}};
function fixture(overrides:Partial<SiteCreationIntakeDeps>={}){
  const seen={writes:0,notifications:0};const deps:SiteCreationIntakeDeps={
    verifyMunicipality:async candidate=>candidate,
    allow:async()=>true,
    persist:async record=>{seen.writes++;expect(record.source).toBe("criacao-de-sites"); expect(record.payload_json.need_id).toBe("credibilidade");return "synthetic-id"},
    onCreated:async()=>{seen.notifications++},
    now:()=> "2026-12-31T06:00:00Z",
    ...overrides,
  };return {seen,deps};
}
test("invalid fields do not touch storage",async()=>{const {deps,seen}=fixture();expect(await completeSiteCreationIntake({...input,consent:false},deps)).toEqual({ok:false,reason:"invalid_fields"});expect(seen.writes).toBe(0)});
test("wrong IBGE pair does not persist",async()=>{const {deps,seen}=fixture({verifyMunicipality:async candidate=>({...candidate,city:"Curitiba"})});expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:false,reason:"invalid_location"});expect(seen.writes).toBe(0)});
test("rate limit does not persist",async()=>{const {deps,seen}=fixture({allow:async()=>false});expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:false,reason:"rate_limited"});expect(seen.writes).toBe(0)});
test("verified choice persists and alerts once",async()=>{const {deps,seen}=fixture();expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:true,created:true});expect(seen.writes).toBe(1);expect(seen.notifications).toBe(1)});
test("dedup accepted without generating another notification",async()=>{const {deps,seen}=fixture({persist:async()=>null});expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:true,created:false});expect(seen.notifications).toBe(0)});
test("storage error is retryable, no false success",async()=>{const {deps,seen}=fixture({persist:async()=>{throw Error("synthetic failure")}});expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:false,reason:"unavailable"});expect(seen.notifications).toBe(0)});
test("notification failure must not convert a committed lead into a failure",async()=>{const {deps,seen}=fixture({onCreated:async()=>{throw Error("synthetic unavailable")}});expect(await completeSiteCreationIntake(input,deps)).toEqual({ok:true,created:true});expect(seen.writes).toBe(1)});
