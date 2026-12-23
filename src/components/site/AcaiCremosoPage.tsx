import { useEffect, useRef, useState } from "react";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";

export default function AcaiCremosoPage() {
  const [copied,setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText("🍇 Açaí Cremoso • Escolha o tamanho do copo, combine frutas, cremes e crocantes ou confira as garrafas. Veja o subtotal durante a montagem.\n\nhttps://0web.com.br/portfolio/acai-cremoso\n\n#AcaiCremoso #AcaiNoCopo #AcaiNaGarrafa"); setCopied(true); }
    catch { window.prompt("Copie a divulgação", "🍇 Açaí Cremoso • Escolha o tamanho do copo, combine frutas, cremes e crocantes ou confira as garrafas. Veja o subtotal durante a montagem.\n\nhttps://0web.com.br/portfolio/acai-cremoso\n\n#AcaiCremoso #AcaiNoCopo #AcaiNaGarrafa"); }
  };
  const frame = useRef<HTMLIFrameElement>(null);
  const { location } = useGeoLocation();
  const city = location ? location.city + " / " + location.state : "";
  function sendCity() {
    frame.current?.contentWindow?.postMessage({ acaiCity: city }, window.location.origin);
  }
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ acaiCity: city }, window.location.origin);
  }, [city]);
  return <main>
    <h1 className="sr-only">Açaí Cremoso — cardápio de açaí no copo e na garrafa</h1>
    <iframe ref={frame} title="Cardápio Açaí Cremoso" src="/images/acai-cremoso/loja.html" onLoad={sendCity}
      style={{display:"block",width:"100%",height:"100dvh",border:0,background:"#fffaf0"}} />
    <button type="button" className="block mx-auto px-4 py-3" onClick={copy}>{copied ? "Divulgação copiada" : "Copiar divulgação do Açaí Cremoso"}</button>
    <a href="https://vendanozap.app/loja/acai-cremoso" className="block p-4 text-center underline">Consultar o cardápio na loja de origem</a>
  </main>;
}
