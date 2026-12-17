import {afterEach,describe,expect,it} from "bun:test";
import {buildDeliciasHandoff} from "./delicias-da-cami-handoff.server";

const originalFetch=globalThis.fetch;
const ibgeRecords=[{
  id:4106902,
  nome:"Curitiba",
  microrregiao:{mesorregiao:{UF:{sigla:"PR"}}},
}];
const installIbgeFetch=()=>{
  globalThis.fetch=(async()=>new Response(JSON.stringify(ibgeRecords),{
    status:200,
    headers:{"content-type":"application/json"},
  })) as typeof fetch;
};
afterEach(()=>{globalThis.fetch=originalFetch;});

const deliveryAddress={
  street:"Rua das Flores",
  number:"100",
  district:"Centro",
  city:"Curitiba",
  state:"PR",
  municipalityIbgeId:4106902,
  locationSource:"manual" as const,
  extra:"",
};

describe("Delícias da Cami assisted order handoff",()=>{
  it("uses the exact owner-provided WhatsApp number and recomputes the subtotal",async()=>{
    installIbgeFetch();
    const result=await buildDeliciasHandoff({
      cart:{"ds-1":1},
      name:"Cliente de teste",
      mode:"retirada",
      note:"",
      consent:true,
      pageUrl:"https://0web.com.br/portfolio/delicias-da-cami?utm_source=teste",
    });
    expect(result.redirect.startsWith("https://wa.me/555484007453?text=")).toBe(true);
    expect(result.subtotalCents).toBe(12000);
  });
  it("requires explicit consent and a non-empty cart",async()=>{
    await expect(buildDeliciasHandoff({cart:{"ds-1":1},name:"Teste",mode:"retirada",note:"",consent:false})).rejects.toThrow();
    await expect(buildDeliciasHandoff({cart:{},name:"Teste",mode:"retirada",note:"",consent:true})).rejects.toThrow();
  });
  it("requires a complete delivery address and an IBGE-valid city/UF before handoff",async()=>{
    await expect(buildDeliciasHandoff({cart:{"ds-1":1},name:"Teste",mode:"entrega",note:"",consent:true})).rejects.toThrow();
    installIbgeFetch();
    const result=await buildDeliciasHandoff({
      cart:{"ds-1":1},
      name:"Teste",
      mode:"entrega",
      address:deliveryAddress,
      note:"",
      consent:true,
    });
    const text=decodeURIComponent(new URL(result.redirect).searchParams.get("text")??"");
    expect(text).toContain("Curitiba/PR");
    await expect(buildDeliciasHandoff({
      cart:{"ds-1":1},
      name:"Teste",
      mode:"entrega",
      address:{...deliveryAddress,municipalityIbgeId:3550308},
      note:"",
      consent:true,
    })).rejects.toThrow("Selecione uma cidade/UF oficial");
  });
});
