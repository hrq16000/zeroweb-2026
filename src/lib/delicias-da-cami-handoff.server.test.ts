import {describe,expect,it} from "bun:test";
import {buildDeliciasHandoff} from "./delicias-da-cami-handoff.server";

describe("Delícias da Cami assisted order handoff",()=>{
  it("uses the exact owner-provided WhatsApp number and recomputes the subtotal",()=>{
    const result=buildDeliciasHandoff({cart:{"ds-1":1},name:"Cliente de teste",mode:"retirada",note:"",consent:true,pageUrl:"https://0web.com.br/portfolio/delicias-da-cami?utm_source=teste"});
    expect(result.redirect.startsWith("https://wa.me/555484007453?text=")).toBe(true);
    expect(result.subtotalCents).toBe(12000);
  });
  it("requires explicit consent and a non-empty cart",()=>{
    expect(()=>buildDeliciasHandoff({cart:{"ds-1":1},name:"Teste",mode:"retirada",note:"",consent:false})).toThrow();
    expect(()=>buildDeliciasHandoff({cart:{},name:"Teste",mode:"retirada",note:"",consent:true})).toThrow();
  });
  it("requires a complete delivery address before creating the handoff",()=>{
    expect(()=>buildDeliciasHandoff({cart:{"ds-1":1},name:"Teste",mode:"entrega",note:"",consent:true})).toThrow();
  });
});
