import { createFileRoute } from "@tanstack/react-router";
import { getRequestIP } from "@tanstack/react-start/server";
export const Route=createFileRoute("/api/public/seo")({
 server:{handlers:{
 GET:async({request})=>(await import("@/lib/site-creation-native.server")).siteCreationNativeStep(request,{},'',200,'seo'),
 POST:async({request})=>{
  let ip:string|null=null;try{ip=getRequestIP({xForwardedFor:true})??null}catch{/* no IP */}
  return (await import("@/lib/site-creation-native.server")).siteCreationNativePost(request,ip,'seo')
 },
 }},
});
