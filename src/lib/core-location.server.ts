import type { GeoIntelligenceMunicipality } from "./geo-intelligence-location";

const TIMEOUT_MS=2500;
type CoreConfig=Readonly<{
  enabled?:string;
  origin?:string;
  token?:string;
  bypass?:string;
}>;
type CoreResponse=Record<string,unknown>;
const record=(value:unknown):value is CoreResponse=>!!value&&typeof value==="object"&&!Array.isArray(value);

function configFromEnv(env:NodeJS.ProcessEnv):CoreConfig{
  return {
    enabled:env.CORE_LOCATION_ENABLED,
    origin:env.CORE_API_ORIGIN,
    token:env.CORE_PORTAL_TOKEN,
    bypass:env.CORE_API_BYPASS,
  };
}

function resolveOrigin(config:CoreConfig):URL|null{
  if(config.enabled!=="true"||!config.origin||!config.token)return null;
  try{
    const url=new URL(config.origin);
    if(url.protocol!=="https:"||url.username||url.password||url.pathname!=="/"||url.search||url.hash)return null;
    return url;
  }catch{return null;}
}

async function requestCore(
  path:string,
  fetcher:typeof fetch,
  env:NodeJS.ProcessEnv,
):Promise<unknown|null>{
  const config=configFromEnv(env);
  const origin=resolveOrigin(config);
  if(!origin)return null;
  const headers:Record<string,string>={
    Authorization:"Bearer "+config.token,
    Accept:"application/json",
  };
  if(config.bypass)headers["x-vercel-protection-bypass"]=config.bypass;
  try{
    const response=await fetcher(new URL(path,origin),{
      method:"GET",
      headers,
      redirect:"error",
      cache:"no-store",
      signal:AbortSignal.timeout(TIMEOUT_MS),
    });
    if(!response.ok)return null;
    return await response.json();
  }catch{return null;}
}

function normalizeMunicipality(value:unknown,expectedState:string):GeoIntelligenceMunicipality|null{
  if(!record(value))return null;
  const id=Number(value.id);
  const city=typeof value.city==="string"?value.city.trim():"";
  const state=typeof value.state==="string"?value.state.toUpperCase():"";
  if(!Number.isSafeInteger(id)||id<1000000||id>9999999||!city||state!==expectedState)return null;
  return {id,city,state};
}

export async function resolveCoreGeoIntelligenceMunicipality(
  city:string,
  state:string,
  fetcher:typeof fetch=fetch,
  env:NodeJS.ProcessEnv=process.env,
):Promise<GeoIntelligenceMunicipality|null>{
  const uf=state.trim().toUpperCase();
  if(!/^[A-Z]{2}$/.test(uf))return null;
  const params=new URLSearchParams({city,state:uf});
  const data=await requestCore("/api/v1/location?"+params.toString(),fetcher,env);
  if(!record(data)||data.apiVersion!=="v1"||data.schemaVersion!==1||data.portal!=="0web"||data.source!=="IBGE")return null;
  return normalizeMunicipality(data.municipality,uf);
}

export async function searchCoreGeoIntelligenceMunicipalityOptions(
  query:string,
  state:string,
  fetcher:typeof fetch=fetch,
  env:NodeJS.ProcessEnv=process.env,
):Promise<GeoIntelligenceMunicipality[]|null>{
  const uf=state.trim().toUpperCase();
  if(!/^[A-Z]{2}$/.test(uf)||query.trim().length<2)return null;
  const params=new URLSearchParams({q:query,uf});
  const data=await requestCore("/api/v1/location?"+params.toString(),fetcher,env);
  if(!record(data)||data.apiVersion!=="v1"||data.schemaVersion!==1||data.portal!=="0web"||data.source!=="IBGE"||
    !Array.isArray(data.municipalities))return null;
  const values=data.municipalities.map(item=>normalizeMunicipality(item,uf));
  if(values.some(item=>item===null))return null;
  return values as GeoIntelligenceMunicipality[];
}
