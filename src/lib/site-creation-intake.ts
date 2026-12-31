import { buildSiteCreationLeadRecord, siteCreationIntakeSchema, type SiteCreationIntake, type ServiceIntakeProfile } from "./site-creation-contract";

type RecordToInsert=ReturnType<typeof buildSiteCreationLeadRecord>;
type Rejection="invalid_fields"|"invalid_location"|"rate_limited"|"unavailable";
export type SiteCreationResult={ok:false;reason:Rejection}|{ok:true;created:boolean};
export type SiteCreationIntakeDeps={
  verifyMunicipality:(input:SiteCreationIntake["municipality"])=>Promise<SiteCreationIntake["municipality"]|null>;
  allow:()=>Promise<boolean>;
  // null is the existing lead_submissions dedup trigger's deliberate skip, never a new conversion.
  persist:(record:RecordToInsert)=>Promise<string|null>;
  onCreated?:(id:string,record:RecordToInsert)=>Promise<void>;
  now:()=>string;
};

export async function completeSiteCreationIntake(raw:unknown,deps:SiteCreationIntakeDeps,profile:ServiceIntakeProfile="creation"):Promise<SiteCreationResult>{
  const checked=siteCreationIntakeSchema.safeParse(raw);
  if(!checked.success)return {ok:false,reason:"invalid_fields"};
  const input=checked.data;
  // SEO profile reuses CRM dispatch; prevent spreadsheet formula prefixes in the sole free-text response.
  if(profile==="seo" && /^[=+\-@]/.test(input.name))return {ok:false,reason:"invalid_fields"};
  try{
    if(!await deps.allow())return {ok:false,reason:"rate_limited"};
    const verified=await deps.verifyMunicipality(input.municipality);
    if(!verified||verified.id!==input.municipality.id||verified.city!==input.municipality.city||verified.state!==input.municipality.state)
      return {ok:false,reason:"invalid_location"};
    const record=buildSiteCreationLeadRecord(input,verified,deps.now(),profile);
    const inserted=await deps.persist(record);
    if(inserted===null)return {ok:true,created:false};
    if(!inserted)return {ok:false,reason:"unavailable"};
    // A notification outage must not cause a second storage attempt after commit.
    if(deps.onCreated)try{await deps.onCreated(inserted,record)}catch{ /* lead has already been persisted */ }
    return {ok:true,created:true};
  }catch{
    return {ok:false,reason:"unavailable"};
  }
}
