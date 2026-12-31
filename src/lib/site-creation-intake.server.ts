import type { Database } from "@/integrations/supabase/types";
import type { ServiceIntakeProfile } from "./site-creation-contract";
import { completeSiteCreationIntake } from "./site-creation-intake";
import { verifySubmittedGeoIntelligenceLocation } from "@/lib/geo-intelligence-location.server";
import { allowPublicIntake } from "@/lib/public-intake-throttle.server";

/** Dedicated adapter, same lead_submissions, GEO contract, RPC limit and dedup trigger. No new DB table. */
export async function submitSiteCreationOnServer(raw:unknown, request:Request, clientIp:string|null,profile:ServiceIntakeProfile="creation"){
  const origin=request.headers.get("origin");
  let sameOrigin=true;
  if(origin)try{sameOrigin=new URL(origin).origin===new URL(request.url).origin}catch{sameOrigin=false}
  if(!sameOrigin||request.headers.get("sec-fetch-site")==="cross-site")return {ok:false as const,reason:"invalid_fields" as const};
  return completeSiteCreationIntake(raw,{
    allow:()=>allowPublicIntake("funnel_submit",clientIp),
    verifyMunicipality:async (candidate)=>{
      const verified=await verifySubmittedGeoIntelligenceLocation({city:candidate.city,state:candidate.state,municipality_ibge_id:candidate.id,source:candidate.source});
      return verified ? {id:verified.id,city:verified.city,state:verified.state,source:verified.source} : null;
    },
    persist:async (record)=>{
      const {supabaseAdmin}=await import("@/integrations/supabase/client.server");
      const notes=[record.payload_json.city+"/"+record.payload_json.state,"Segmento: "+record.payload_json.segment,"Necessidade: "+record.payload_json.need,"Prioridade: "+record.payload_json.priority].join("\n");
      const {data,error}=await supabaseAdmin.from("lead_submissions").insert({...record,status:"novo",notes} as Database["public"]["Tables"]["lead_submissions"]["Insert"]).select("id").maybeSingle();
      if(error)throw new Error("site_creation_storage");
      return data?.id??null;
    },
    now:()=>new Date().toISOString(),
  },profile);
}
