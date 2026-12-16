/** Cardápio e cálculo autoritativo do pedido assistido da Delícias da Cami. */
export const deliciasMenu = [
  { id:"ds-1",category:"Doces + salgados",name:"Combo 1",description:"100 salgados + 50 doces",cents:12000,unit:"combo" },
  { id:"ds-2",category:"Doces + salgados",name:"Combo 2",description:"200 salgados + 100 doces",cents:24000,unit:"combo" },
  { id:"ds-3",category:"Doces + salgados",name:"Combo 3",description:"300 salgados + 150 doces",cents:36000,unit:"combo" },
  { id:"ds-4",category:"Doces + salgados",name:"Combo 4",description:"400 salgados + 200 doces",cents:48000,unit:"combo" },
  { id:"ts-1",category:"Torta + salgados",name:"Combo 1",description:"150 salgados + 1,5 kg de torta",cents:20000,unit:"combo" },
  { id:"ts-2",category:"Torta + salgados",name:"Combo 2",description:"250 salgados + 2 kg de torta",cents:30000,unit:"combo" },
  { id:"ts-3",category:"Torta + salgados",name:"Combo 3",description:"400 salgados + 3 kg de torta",cents:48000,unit:"combo" },
  { id:"tds-1",category:"Torta + doces + salgados",name:"Combo 1",description:"100 salgados + 50 doces + 1 kg de torta",cents:17500,unit:"combo" },
  { id:"tds-2",category:"Torta + doces + salgados",name:"Combo 2",description:"200 salgados + 100 doces + 2 kg de torta",cents:35000,unit:"combo" },
  { id:"tds-3",category:"Torta + doces + salgados",name:"Combo 3",description:"300 salgados + 150 doces + 3 kg de torta",cents:52500,unit:"combo" },
  { id:"cento-salgados",category:"Centos",name:"Cento de salgados",description:"100 unidades · pastel de carne, pastel de frango ou enroladinho",cents:8000,unit:"cento" },
  { id:"cento-doces",category:"Centos",name:"Cento de doces",description:"100 unidades · brigadeiro, beijinho ou paçoca",cents:8000,unit:"cento" },
] as const;

export type DeliciasCart=Record<string,number>;
export type DeliciasMode="retirada"|"entrega";
export type DeliciasHandoffInput={
  cart:DeliciasCart;name:string;mode:DeliciasMode;
  address?:{street:string;number:string;district:string;city:string;state:string;municipalityIbgeId:number;locationSource:"ip"|"ibge"|"manual";extra:string};
  note:string;consent:boolean;pageUrl?:string;
};
export const deliciasCategories=[...new Set(deliciasMenu.map((item)=>item.category))];
export const deliciasMoney=(cents:number)=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(cents/100);

export function normalizeDeliciasCart(value:unknown):DeliciasCart {
  if(!value||typeof value!=="object"||Array.isArray(value))return {};
  const raw=value as Record<string,unknown>;
  return Object.fromEntries(deliciasMenu.flatMap((item)=>{
    const quantity=raw[item.id];
    return typeof quantity==="number"&&Number.isInteger(quantity)&&quantity>0?[[item.id,Math.min(quantity,99)]]:[];
  }));
}
export function deliciasOrder(cart:DeliciasCart) {
  const clean=normalizeDeliciasCart(cart);
  const rows=deliciasMenu.flatMap((item)=>clean[item.id]?[{...item,qty:clean[item.id],subtotal:item.cents*clean[item.id]}]:[]);
  const count=rows.reduce((total,item)=>total+item.qty,0);
  const cents=rows.reduce((total,item)=>total+item.subtotal,0);
  const lines=rows.map((item)=>item.qty+"× "+item.category+" — "+item.name+" ("+deliciasMoney(item.cents)+"/"+item.unit+") = "+deliciasMoney(item.subtotal));
  return {rows,count,cents,lines};
}
export function deliciasOrderOrigin(pageUrl:unknown) {
  const canonical=new URL("https://0web.com.br/portfolio/delicias-da-cami");
  if(typeof pageUrl!=="string")return canonical.href;
  try {
    const source=new URL(pageUrl);
    for(const key of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id"]){
      const value=source.searchParams.get(key);
      if(value&&/^[a-zA-Z0-9._~ -]{1,60}$/.test(value))canonical.searchParams.set(key,value);
    }
    const cta=source.searchParams.get("cta");
    if(cta&&/^[a-z-]{1,48}$/.test(cta))canonical.searchParams.set("cta",cta);
  } catch { /* Origem ausente ou inválida nunca impede a encomenda. */ }
  return canonical.href;
}
export const deliciasFaq=[
  {question:"Como faço uma encomenda na Delícias da Cami?",answer:"Escolha os combos ou os centos de doces e salgados, ajuste as quantidades, informe seu nome e a modalidade desejada, revise o resumo e envie a solicitação pelo WhatsApp. A equipe confirma disponibilidade, prazo e valor final."},
  {question:"Quais combos de doces, salgados e tortas estão disponíveis?",answer:"O cardápio apresenta combos de doces com salgados, combos de torta com salgados e combos completos com torta, doces e salgados. As quantidades e os preços de cada opção aparecem no próprio cardápio."},
  {question:"Quais opções são vendidas por cento?",answer:"O cardápio informa cento de salgados por R$ 80,00, com pastel de carne, pastel de frango e enroladinho, e cento de doces por R$ 80,00, com brigadeiro, beijinho e paçoca."},
  {question:"A Delícias da Cami trabalha com entrega e retirada?",answer:"Sim. A encomenda pode ser solicitada para tele-entrega ou retirada. A área atendida, o frete, o prazo e a disponibilidade precisam ser confirmados diretamente pelo WhatsApp."},
  {question:"Onde fica a Delícias da Cami em Caxias do Sul?",answer:"O endereço informado é Rua Ceará, 87, Jardim América, Caxias do Sul, Rio Grande do Sul, CEP 95050-110."},
  {question:"O pedido é pago diretamente pelo site?",answer:"Não. O site monta e encaminha uma solicitação de encomenda pelo WhatsApp. O pagamento, a disponibilidade, o prazo e o frete são combinados diretamente com a Delícias da Cami."}
] as const;
