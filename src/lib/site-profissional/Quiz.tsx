import { siteProfessionalAttribution, type SiteProfessionalOffer } from "./attribution";
import {
  rememberSiteProfessionalConfirmation,
  rememberWhatsAppHandoff,
  safeWhatsAppHandoff,
} from "./whatsapp-handoff";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  LoaderCircle,
  MapPin,
  LocateFixed,
} from "lucide-react";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import { getAttributionPayload } from "@/lib/site-config";
import { getConsent, trackConversion } from "@/lib/analytics";
import {
  GEO_INTELLIGENCE_UFS,
  suggestGeoIntelligenceMunicipalities,
  normalizeGeoIntelligenceText,
  type GeoIntelligenceMunicipality as Place,
} from "@/lib/geo-intelligence-location";
import { needs, primary, extra, priorities, questions, pair } from "./choices";
import { deviceCity, networkCity } from "./detect";
import {
  availableSharedMunicipality,
  confirmedSharedMunicipality,
  type CampaignMunicipalitySelection as Selection,
} from "./selection";

import { starterCities } from "./starter-cities";

function Picker({ cities, onSelect }: { cities: Place[]; onSelect: (place: Place) => void }) {
  const [filter, setFilter] = useState("");
  const [term, setTerm] = useState("");
  const [uf, setUf] = useState("");
  useEffect(() => {
    const id = setTimeout(() => setTerm(filter.trim()), 180);
    return () => clearTimeout(id);
  }, [filter]);
  const pending = filter.trim() !== term;
  const options =
    term.length < 2
      ? starterCities.slice(0, 8)
      : suggestGeoIntelligenceMunicipalities(
          normalizeGeoIntelligenceText(term) === "sjp" ? "São José dos Pinhais/PR" : term,
          cities,
        );
  return (
    <div className="sp-pick">
      <label>
        Filtrar a lista de municípios
        <input
          type="search"
          value={filter}
          maxLength={95}
          placeholder="Nome ou parte do nome"
          autoComplete="off"
          aria-controls="sp-results"
          onChange={(e) => {
            setFilter(e.target.value);
            setUf("");
          }}
        />
      </label>
      <div id="sp-results" aria-live="polite">
        {pending ? (
          <p>Filtrando…</p>
        ) : options.length ? (
          <div className="sp-city-list">
            {options.map((place) => (
              <button type="button" key={place.id} onClick={() => onSelect(place)}>
                {pair(place)}
              </button>
            ))}
          </div>
        ) : (
          <p>Nenhum município encontrado. Selecione pela UF abaixo.</p>
        )}
      </div>
      <label>
        Ou escolha pelo estado
        <select value={uf} onChange={(e) => setUf(e.target.value)}>
          <option value="">Selecionar UF</option>
          {Array.from(GEO_INTELLIGENCE_UFS).map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {uf && (
        <label>
          Município de atendimento
          <select
            value=""
            onChange={(e) => {
              const place = cities.find((x) => x.id === Number(e.target.value) && x.state === uf);
              if (place) onSelect(place);
            }}
          >
            <option value="">Selecionar município</option>
            {cities
              .filter((x) => x.state === uf)
              .map((x) => (
                <option key={x.id} value={x.id}>
                  {pair(x)}
                </option>
              ))}
          </select>
        </label>
      )}
    </div>
  );
}
function Choices({
  items,
  answer,
  choose,
}: {
  items: string[];
  answer: string;
  choose: (item: string) => void;
}) {
  return (
    <div className="sp-choices">
      {items.map((label) => (
        <button
          key={label}
          type="button"
          aria-pressed={answer === label}
          onClick={() => choose(label)}
        >
          {label}
          {answer === label ? <Check size={20} /> : <ChevronRight size={20} />}
        </button>
      ))}
    </div>
  );
}
function mask(value: string) {
  const n = value
    .replace(/\D/g, "")
    .replace(/^55(?=\d{10,11}$)/, "")
    .slice(0, 11);
  if (n.length <= 2) return n;
  return "(" + n.slice(0, 2) + ") " + n.slice(2).replace(/^(\d{4,5})(\d{4})$/, "$1-$2");
}

export function SiteQuiz({
  action,
  initialName = "",
  offer = "site-profissional",
}: {
  action: string;
  initialName?: string;
  /** Allowlisted offer id; the API derives source/landing_page from it. */
  offer?: SiteProfessionalOffer;
}) {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState("");
  const [segment, setSegment] = useState("");
  const [other, setOther] = useState(false);
  const [priority, setPriority] = useState("");
  const [place, setPlace] = useState<Selection | null>(null);
  const [adjust, setAdjust] = useState(false);
  const [locating, setLocating] = useState(false);
  const [cities, setCities] = useState<Place[]>(starterCities);
  const [offline, setOffline] = useState(false);
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const version = useRef(0);
  const attempted = useRef(false);
  useEffect(() => {
    if (initialName) setName(initialName);
  }, [initialName]);
  const geo = useGeoLocation();
  const shared = useRef(geo.location);
  shared.current = geo.location;
  useEffect(() => {
    return () => {
      version.current++;
    };
  }, []);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.closest("dialog")?.scrollTo(0, 0);
  }, [step, other, adjust]);
  async function load() {
    try {
      const catalogue = await import("./catalogue");
      setOffline(false);
      setCities(catalogue.cities);
      return catalogue;
    } catch {
      setOffline(true);
      return null;
    }
  }
  async function locate(force = false) {
    const ticket = ++version.current;
    setLocating(true);
    setAdjust(false);
    const preset = confirmedSharedMunicipality(shared.current, force);
    if (preset) {
      // The visitor already chose or confirmed a canonical municipality.
      // Populate it immediately; a failed optional catalogue must not erase it.
      setPlace(preset);
      setLocating(false);
      void load();
      return;
    }
    const gps = deviceCity();
    const catalogue = load();
    const detected = await gps;
    if (version.current !== ticket) return;
    let next: Selection | null = detected ? { ...detected, source: "gps" } : null;
    if (!next) {
      const candidate = shared.current
        ? availableSharedMunicipality(shared.current, (await catalogue)?.byId)
        : null;
      if (version.current !== ticket) return;
      if (candidate) next = candidate;
      else {
        const ip = await networkCity(catalogue.then((value) => value?.cities ?? starterCities));
        if (ip) next = { ...ip, source: "ip" };
      }
    }
    if (ticket !== version.current) return;
    setPlace(next);
    setLocating(false);
    setAdjust(!next);
  }
  function change() {
    version.current++;
    setAdjust(true);
    setLocating(false);
  }
  function chooseCity(city: Place) {
    version.current++;
    setPlace({ ...city, source: "manual" });
    setAdjust(false);
    setLocating(false);
  }
  function move(next: number) {
    setError("");
    setStep(next);
  }
  function back() {
    if (step === 2 && other) {
      setOther(false);
      return;
    }
    if (step === 3) {
      version.current++;
      setLocating(false);
      setAdjust(!place);
    }
    move(step - 1);
  }
  function pickSegment(option: string) {
    if (option === "Outro") {
      setOther(true);
      return;
    }
    setSegment(option);
    move(3);
    if (!place && !attempted.current) {
      attempted.current = true;
      void locate();
    }
  }
  function showConfirmation() {
    if (offer === "site-90-por-ano") {
      window.location.assign("/site-profissional/obrigado?offer=site-90-por-ano");
    } else {
      window.location.assign("/site-profissional/obrigado");
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || step !== 5 || !place) return;
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2 || !/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(digits)) {
      setError("Confira o nome e o WhatsApp com DDD.");
      return;
    }
    setBusy(true);
    setError("");
    // Reserve the WhatsApp tab during the actual submit gesture. After awaiting
    // the server, a new popup would be blocked by many mobile browsers.
    let whatsappTab: Window | null = null;
    try {
      whatsappTab = window.open("about:blank", "_blank");
      if (whatsappTab) {
        whatsappTab.opener = null;
        whatsappTab.document.title = "0WEB · Preparando seu WhatsApp";
        whatsappTab.document.body.textContent = "Aguarde a confirmação do seu pedido…";
      }
    } catch {
      whatsappTab?.close();
      whatsappTab = null;
    }
    try {
      const attribution = siteProfessionalAttribution(getAttributionPayload());
      const response = await fetch("/api/public/site-profissional", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(event.currentTarget)),
          offer,
          phone: digits,
          ...attribution,
        }),
      });
      const result = response.ok ? await response.json() : null;
      if (!result?.ok) {
        whatsappTab?.close();
        if (response.status === 422) {
          move(3);
          change();
        }
        setError(
          response.status === 422
            ? "Confirme o município na lista."
            : response.status === 400
              ? "Confira suas escolhas e o telefone."
              : "Não conseguimos confirmar o envio. Tente novamente.",
        );
        setBusy(false);
        return;
      }
      try {
        if (result.created === true) {
          trackConversion("generate_lead", {
            source: offer,
            meta_event_name: "Lead",
          });
          const consent = getConsent();
          const pixel = window as unknown as {
            fbq?: (...args: unknown[]) => void;
            __0web_meta_pixel_id?: string;
          };
          // Direct fbq is the single source of the Meta Lead: AnalyticsBootstrap
          // sets __0web_meta_pixel_id only when it inited the pixel from
          // VITE_META_PIXEL_ID. GTM still receives generate_lead above, but
          // must not contain a Meta Pixel/Lead tag or this would duplicate.
          // Gating on our marker (not on GTM's presence) keeps Lead firing
          // when GTM is loaded, and stays silent when no pixel ID is set.
          // Lead fires only after a new server-confirmed cadastro and
          // an explicit, current grant of ad storage.
          if (
            consent.decided === true &&
            consent.ad_storage === "granted" &&
            !!pixel.__0web_meta_pixel_id &&
            typeof pixel.fbq === "function"
          ) {
            pixel.fbq("track", "Lead", { source: offer });
          }
        }
      } catch {
        /* optional */
      }
      try {
        rememberSiteProfessionalConfirmation(window.sessionStorage);
      } catch {
        /* optional */
      }
      const whatsappUrl = safeWhatsAppHandoff(result.whatsappPath);
      if (whatsappUrl) {
        try {
          rememberWhatsAppHandoff(window.sessionStorage, whatsappUrl);
        } catch {
          /* optional */
        }
        if (whatsappTab && !whatsappTab.closed) {
          try {
            whatsappTab.location.replace(new URL(whatsappUrl, window.location.origin).href);
            showConfirmation();
            return;
          } catch {
            whatsappTab.close();
          }
        }
        // Popup blocked or closed: direct same-tab navigation, never another questionnaire.
        window.location.assign(whatsappUrl);
        return;
      }
      whatsappTab?.close();
      showConfirmation();
    } catch {
      whatsappTab?.close();
      setError("Sem conexão. Suas escolhas estão salvas nesta janela. Tente novamente.");
      setBusy(false);
    }
  }
  return (
    <form className="sp-quiz" method="post" action={action} onSubmit={submit} aria-busy={busy}>
      <small>{offer === "site-90-por-ano" ? "Sua amostra gratuita · R$ 90/ano" : "Diagnóstico gratuito"}</small>
      <div className="sp-steps">
        <progress
          value={initialName ? step + 1 : step}
          max={initialName ? 6 : 5}
          aria-label="Progresso do diagnóstico"
        />
        <span aria-live="polite">
          Passo {initialName ? step + 1 : step} de {initialName ? 6 : 5}
        </span>
      </div>
      <h2 id="sp-dialog-title" ref={title} tabIndex={-1}>
        {other && step === 2 ? "Qual destas áreas combina com seu negócio?" : questions[step - 1]}
      </h2>
      {step === 1 && offer === "site-90-por-ano" && (
        <p>Escolha seu objetivo para prepararmos uma prévia do seu negócio. Só paga se aprovar.</p>
      )}
      {step === 1 && (
        <Choices
          items={needs}
          answer={need}
          choose={(value) => {
            if (value !== need) setPriority("");
            setNeed(value);
            setOther(false);
            move(2);
            void load();
          }}
        />
      )}
      {step === 2 && (
        <>
          <p>
            Ao escolher, você pode permitir a localização para sugerirmos seu município. Se
            preferir, negue e use a região da rede ou a lista.
          </p>
          <Choices
            items={other ? extra : [...primary, "Outro"]}
            answer={segment}
            choose={pickSegment}
          />
        </>
      )}
      {step === 3 && (
        <>
          {locating && (
            <>
              <p role="status">Buscando seu município…</p>
              <button type="button" className="sp-link" onClick={change}>
                Escolher na lista
              </button>
            </>
          )}
          {place && !adjust && !locating && (
            <>
              <div className="sp-detected">
                <MapPin aria-hidden="true" />
                <div>
                  <strong>{pair(place)}</strong>
                  <span>
                    {place.source === "gps"
                      ? "Detectado pelo GPS"
                      : place.source === "ip"
                        ? "Detectado pela rede · aproximado"
                        : "Selecionado"}
                  </span>
                </div>
                <button type="button" onClick={change}>
                  Ajustar
                </button>
              </div>
              <p>Essa é a cidade onde sua empresa atende?</p>
              <button
                type="button"
                className="sp-action"
                onClick={() => {
                  geo.setManualLocation({
                    id: place.id,
                    city: place.city,
                    state: place.state,
                  });
                  move(4);
                }}
              >
                Sim, continuar <ArrowRight size={18} />
              </button>
            </>
          )}
          {adjust && (
            <>
              <button type="button" className="sp-link" onClick={() => void locate(true)}>
                <LocateFixed size={17} /> Usar a localização do aparelho
              </button>
              {offline && (
                <button type="button" className="sp-link" onClick={() => void load()}>
                  Recarregar a lista nacional
                </button>
              )}
              <Picker cities={cities} onSelect={chooseCity} />
              {place && (
                <button type="button" className="sp-link" onClick={() => setAdjust(false)}>
                  Manter {pair(place)}
                </button>
              )}
            </>
          )}
        </>
      )}
      {step === 4 && (
        <Choices
          items={priorities(need)}
          answer={priority}
          choose={(item) => {
            setPriority(item);
            move(5);
          }}
        />
      )}
      {step === 5 && place && (
        <>
          <div className="sp-summary">
            <strong>
              {segment} · {pair(place)}
            </strong>
            <span>{need}</span>
            <span>Prioridade · {priority}</span>
          </div>
          <input type="hidden" name="offer" value={offer} />
          <input type="hidden" name="services" value={need} />
          <input type="hidden" name="segment" value={segment} />
          <input type="hidden" name="priority" value={priority} />
          <input type="hidden" name="city" value={pair(place)} />
          <input type="hidden" name="ibge" value={place.id} />
          <input
            name="website"
            hidden
            autoComplete="off"
            tabIndex={-1}
            aria-label="Deixe em branco"
          />
          <label>
            Nome
            <input
              required
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            WhatsApp com DDD
            <input
              type="tel"
              name="phone"
              required
              autoComplete="tel-national"
              inputMode="tel"
              value={phone}
              placeholder="(00) 00000-0000"
              onChange={(e) => setPhone(mask(e.target.value))}
            />
          </label>
          <p>
            A 0WEB usará estes dados para responder ao seu pedido. Após registrar, abriremos o
            WhatsApp com o resumo para você confirmar o envio.{" "}
            <a href="/politica-privacidade">Política de privacidade</a>
          </p>
          <button className="sp-action" type="submit" disabled={busy}>
            {busy ? "Enviando…" : "Enviar e abrir WhatsApp"}
            {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight size={18} />}
          </button>
        </>
      )}
      {error && <strong role="alert">{error}</strong>}
      {step > 1 && (
        <button className="sp-back" type="button" onClick={back} disabled={busy}>
          <ArrowLeft size={16} />
          Voltar
        </button>
      )}
    </form>
  );
}
