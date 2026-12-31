import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestIP } from "@tanstack/react-start/server";
import { siteCreationIntakeSchema } from "./site-creation-contract";

export const submitSiteCreationLead=createServerFn({method:"POST"}).inputValidator((input:unknown)=>siteCreationIntakeSchema.parse(input)).handler(async({data})=>{
  const {submitSiteCreationOnServer}=await import("./site-creation-intake.server");
  let ip:string|null=null;
  try{ip=getRequestIP({xForwardedFor:true})??null}catch{/* no request IP */}
  return submitSiteCreationOnServer(data,getRequest(),ip);
});
