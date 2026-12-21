import { portfolioMessageFrame } from "./portfolio-message-frame";
import contacts from "@/config/portfolio-whatsapp.json";
import {verifySubmittedGeoIntelligenceLocation} from "@/lib/geo-intelligence-location.server";
import {deliciasMoney,deliciasOrder,deliciasOrderOrigin,normalizeDeliciasCart,type DeliciasHandoffInput} from "./delicias-da-cami-order";
const storeAddress="Rua Ceará, 87, Jardim América, Caxias do Sul – RS, 95050-110, Brasil";
const contactMap=(contacts as {contacts?:Record<string,{whatsapp?:string|null}>}).contacts??{};
const recipient=contactMap["delicias-da-cami"]?.whatsapp??"";
const clean=(value:unknown,limit:number)=>typeof value==="string"?value.replace(/[\r\n\t]+/g," ").trim().slice(0,limit):"";

export async function buildDeliciasHandoff(body:DeliciasHandoffInput, trustedOrigin?: string) {
  if(!body||body.consent!==true)throw new Error("Revise e autorize o envio da encomenda.");
  if(!/^\d{12,15}$/.test(recipient))throw new Error("O destino de atendimento não está configurado.");
  const order=deliciasOrder(normalizeDeliciasCart(body.cart));
  const name=clean(body.name,120);
  if(!order.count||!name||!["retirada","entrega"].includes(body.mode))throw new Error("Informe os itens, seu nome e a modalidade de recebimento.");
  let delivery="";
  if(body.mode==="entrega"){
    const address=body.address??({} as NonNullable<DeliciasHandoffInput["address"]>);
    const parts=[clean(address.street,140),clean(address.number,30),clean(address.district,90)];
    if(parts.some((part)=>!part))throw new Error("Preencha rua, número e bairro para tele-entrega.");
    const verifiedLocation=await verifySubmittedGeoIntelligenceLocation({
      city:address.city,
      state:address.state,
      municipality_ibge_id:address.municipalityIbgeId,
      source:address.locationSource,
    });
    if(!verifiedLocation)throw new Error("Selecione uma cidade/UF oficial antes de enviar a encomenda.");
    delivery=[...parts,verifiedLocation.city+"/"+verifiedLocation.state].join(" · ")+(clean(address.extra,180)?" · "+clean(address.extra,180):"");
  }
  const note=clean(body.note,500);
  const origin=deliciasOrderOrigin(body.pageUrl);
  const frame=portfolioMessageFrame(trustedOrigin ? new URL("/portfolio/delicias-da-cami", trustedOrigin).href : origin);
  const lines=[
    "*PEDIDO DE ENCOMENDA*","",
    "Olá, Delícias da Cami! 💛",
    ...frame.opening,
    "Gostaria de solicitar esta encomenda pelo cardápio digital:","",
    ...order.lines,"",
    "SUBTOTAL DOS PRODUTOS: "+deliciasMoney(order.cents),
    "Frete: não incluído; confirmar no atendimento.","",
    "Nome: "+name,
    body.mode==="entrega"?"Modalidade: tele-entrega a confirmar\nEndereço: "+delivery:"Modalidade: retirada a confirmar\nLocal: "+storeAddress,
    ...(note?["Sabores, distribuição e observações: "+note]:[]),
    "Origem: "+origin,"",
    "Por favor, confirme disponibilidade, prazo, área de tele-entrega, frete e valor final. Obrigado(a)!"
  ];
  return {redirect:"https://wa.me/"+recipient+"?text="+encodeURIComponent(lines.join("\n") + (frame.footer ? "\n" + frame.footer : "")),subtotalCents:order.cents};
}
