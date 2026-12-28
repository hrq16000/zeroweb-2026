import { siteProfessionalLandingAction, resolveSiteProfessionalOffer } from "./attribution";
import {
  GEO_INTELLIGENCE_UFS,
  parseVercelGeoIntelligenceHint,
  findExactGeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";
import { cities, byId } from "./catalogue";
import { starterCities } from "./starter-cities";
import { needs, primary, extra, segments, priorities, questions, pair } from "./choices";

const escapedName = (value: string) =>
  value
    .trim()
    .slice(0, 100)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const hidden = (key: string, value: string | number) =>
  '<input type="hidden" name="' + key + '" value="' + value + '">';
const button = (key: string, value: string, label = value) =>
  '<button name="' + key + '" value="' + value + '">' + label + "</button>";
const options = (key: string, values: string[]) => values.map((v) => button(key, v)).join("");

function ipHint(headers: Headers) {
  const hint =
    parseVercelGeoIntelligenceHint({
      country: headers.get("x-vercel-ip-country"),
      city: headers.get("x-vercel-ip-city"),
      region: headers.get("x-vercel-ip-country-region"),
    }) ??
    parseVercelGeoIntelligenceHint({
      country: headers.get("cf-ipcountry"),
      city: headers.get("cf-ipcity"),
      region: headers.get("cf-region-code") ?? headers.get("cf-region"),
    });
  return hint && findExactGeoIntelligenceMunicipality(hint.city, hint.state, cities);
}

// Only catalogue labels, allowlisted answers and canonical IDs can enter this HTML.
// Neither the contact nor the visitor's search terms travel in a URL.
export function nativeStep(request: Request, fields: Record<string, string> = {}) {
  const { services, segment, priority, uf } = fields;
  const offer = resolveSiteProfessionalOffer(fields.offer);
  const name = escapedName(fields.name ?? "");
  const city = byId.get(Number(fields.ibge));
  const back = Number(fields._back);
  const step =
    !needs.includes(services) || back === 1
      ? 1
      : !segments.includes(segment) || back === 2
        ? 2
        : !city || back === 3
          ? 3
          : !priorities(services).includes(priority) || back === 4
            ? 4
            : 5;
  const more = step === 2 && segment === "Outro";
  let body =
    (step < 5 ? hidden("_wizard", step) + (name ? hidden("name", name) : "") : "") +
    hidden("offer", offer);
  if (step > 1) body += hidden("services", services);
  if (step > 2) body += hidden("segment", segment);
  if (step > 3 && city) body += hidden("ibge", city.id) + hidden("city", pair(city));
  if (step === 1) body += options("services", needs);
  if (step === 2) body += options("segment", more ? extra : [...primary, "Outro"]);
  if (step === 3) {
    const detected = city ?? ipHint(request.headers);
    if (detected && !GEO_INTELLIGENCE_UFS.has(uf))
      body += button(
        "ibge",
        String(detected.id),
        pair(detected) + (city ? " · manter" : " · sugestão da rede"),
      );
    if (GEO_INTELLIGENCE_UFS.has(uf)) {
      body +=
        '<label>Município<select name="ibge" required><option value="">Escolha na lista</option>' +
        cities
          .filter((x) => x.state === uf)
          .map((x) => '<option value="' + x.id + '">' + pair(x) + "</option>")
          .join("") +
        "</select></label><button>Continuar</button>";
    } else {
      for (const { id } of starterCities.slice(0, 8)) {
        const place = byId.get(id);
        if (place && place.id !== detected?.id) body += button("ibge", String(id), pair(place));
      }
      body +=
        '<label>Outros municípios<select name="uf"><option value="">Selecione o estado</option>' +
        Array.from(GEO_INTELLIGENCE_UFS)
          .map((x) => "<option>" + x + "</option>")
          .join("") +
        "</select></label><button>Ver municípios</button>";
    }
  }
  if (step === 4) body += options("priority", priorities(services));
  if (step === 5 && city) {
    body +=
      hidden("priority", priority) +
      "<p>" +
      segment +
      " · " +
      pair(city) +
      "<br>" +
      services +
      " · " +
      priority +
      "</p>" +
      '<input name="website" hidden autocomplete="off" tabindex="-1"><label>Nome<input name="name" minlength="2" maxlength="100" autocomplete="name" value="' +
      name +
      '" required></label>' +
      '<label>WhatsApp com DDD<input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(00) 00000-0000" maxlength="20" required></label>' +
      '<p>A 0WEB usará estes dados para responder ao seu pedido. Após registrar, abriremos o WhatsApp com o resumo para você confirmar o envio. <a href="/politica-privacidade">Política de privacidade</a></p><button>Enviar e abrir WhatsApp</button>';
  }
  const previous =
    step > 1
      ? '<form method="post">' +
        hidden("_wizard", "back") +
        hidden("offer", offer) +
        (name ? hidden("name", name) : "") +
        hidden("services", services) +
        (step > 2 ? hidden("segment", segment) : "") +
        (step > 3 && city ? hidden("ibge", city.id) : "") +
        button(
          "_back",
          String(more ? 2 : step === 3 && GEO_INTELLIGENCE_UFS.has(uf) ? 3 : step - 1),
          "← Voltar",
        ) +
        "</form>"
      : "";
  const landingHref = siteProfessionalLandingAction(
    Object.fromEntries(new URL(request.url).searchParams),
    offer,
  ).replaceAll("&", "&amp;");
  const displayStep = name ? step + 1 : step;
  const displayTotal = name ? 6 : 5;
  const title = more ? "Qual destas áreas combina com seu negócio?" : questions[step - 1];
  return new Response(
    `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | 0WEB</title>
 <style>*{box-sizing:border-box}body{font:17px/1.45 system-ui;color:#f8fbff;background:#081024;margin:0 auto;max-width:520px;padding:6vh 20px}form,label{display:grid;gap:12px;min-width:0}h1{font-size:30px;line-height:1.1}button,input,select{font:inherit;color:inherit;text-align:left;border:1px solid #6183b7;border-radius:14px;padding:14px;background:#132449;max-width:100%;min-width:0}button{cursor:pointer}button:hover,button:focus{background:#234688}form+form{margin:16px 0}a,small{color:#73deff}progress{display:block;width:100%;margin-top:10px;accent-color:#70e9ff}</style>
 <body><main><small>0WEB · Diagnóstico gratuito · Passo ${displayStep} de ${displayTotal}</small><progress max="${displayTotal}" value="${displayStep}" aria-label="Progresso"></progress><h1>${title}</h1>
 <form method="post">${body}</form>${previous}<a href="${landingHref}">Voltar à página</a></main></body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "private, no-store",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
        "Referrer-Policy": "same-origin",
      },
    },
  );
}
