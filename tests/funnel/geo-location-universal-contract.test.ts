import { describe, expect, test } from "bun:test";
import { readFileSync } from "fs";
import { resolve } from "path";
import { clearStoredGeoLocationOverride } from "../../src/components/site/GeoLocationProvider";

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");
const rootShell = source("src/routes/__root.tsx");
const provider = source("src/components/site/GeoLocationProvider.tsx");
const geoField = source("src/components/site/GeoIntelligenceLocationField.tsx");
const contactForm = source("src/components/site/ContactFormWhatsApp.tsx");
const geoLegacy = source("src/lib/geo-location.ts");
const funnelRunner = source("src/components/funnel/FunnelRunner.tsx");
const dynamicFunnels = source("src/lib/dynamic-funnel.functions.ts");
const geoLead = source("src/lib/lead-intake.functions.ts");
const geoServer = source("src/lib/geo-intelligence-location.server.ts");
const portfolioDialog = source("src/components/site/PortfolioHostLeadDialog.tsx");
const portfolioLead = source("src/lib/portfolio-host-leads.functions.ts");
const visitorFunnel = source("src/lib/visitor-funnel.functions.ts");
const geoBusinessFunnel = source("src/routes/funil-geo-intelligence-360.tsx");
const homeChatbot = source("src/components/chatbot/HomeChatbot.tsx");
const portfolioIndex = source("src/routes/portfolio.index.tsx");
const beautyQuiz = source("src/components/site/BeautyBookingQuiz.tsx");

describe("0WEB universal municipality and UF contract", () => {
  test("the provider is mounted at the root shell, including routes outside GlobalAppShell", () => {
    expect(rootShell).toContain("<GeoLocationProvider>{children}</GeoLocationProvider>");
  });

  test("a confirmed manual or GPS municipality cannot be overwritten by a late GeoIP result", () => {
    expect(provider).toContain("manualOverride.current = true;");
    expect(provider).toContain("if (!active || manualOverride.current) return;");
    expect(provider).toContain('value.source !== "manual" && value.source !== "gps"');
    expect(provider).toContain("sessionStorage.setItem(STORAGE_KEY, JSON.stringify(location))");
  });

  test("restoring the detected IP municipality clears a stale manual session override before reload", () => {
    const detectedSetter = provider.slice(
      provider.indexOf("const setDetectedLocation"),
      provider.indexOf("const requestGpsFallback"),
    );
    expect(detectedSetter).toContain("clearStoredGeoLocationOverride();");
    expect(provider).toContain("sessionStorage.removeItem(STORAGE_KEY)");

    const key = "0web_geo_location_v1";
    const previousManual = {
      id: 3550308,
      city: "São Paulo",
      state: "SP",
      source: "manual",
    };
    sessionStorage.setItem(key, JSON.stringify(previousManual));
    expect(JSON.parse(sessionStorage.getItem(key) ?? "null")).toEqual(previousManual);

    clearStoredGeoLocationOverride();

    // The provider's mount effect reads this same session key after a reload.
    // A null value makes it resolve the original IP municipality again.
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  test("GPS is an explicit last resort, never part of provider initialization", () => {
    const mountEffect = provider.slice(
      provider.indexOf("useEffect(() => {"),
      provider.indexOf("const setManualLocation"),
    );
    expect(mountEffect).not.toContain("requestGps");
    expect(provider).toContain('if (status !== "resolved" || locationRef.current) return null;');
    expect(provider).toContain("selectionVersion.current !== versionAtStart");
    expect(provider).toContain("setDetectedLocation");
    expect(geoField).toContain("onClick={() => void handleGpsFallback()}");
    expect(contactForm).toContain('!location && locationStatus === "resolved"');
  });

  test("lead payloads do not store raw coordinates or dynamic-funnel IP metadata", () => {
    expect(contactForm).not.toContain("geo_lat");
    expect(contactForm).not.toContain("geo_lng");
    expect(dynamicFunnels).not.toContain("ipwho.is");
    expect(dynamicFunnels).not.toContain("ip, user_agent");
    expect(dynamicFunnels).toContain("resolveGeoIntelligenceIpHint");
    expect(geoLegacy).toContain("delete safe.latitude");
    expect(geoLegacy).toContain("delete safe.longitude");
  });

  test("dynamic funnels prefill locality questions without overwriting visitor edits", () => {
    expect(funnelRunner).toContain("buildGeoIntelligenceLocationPrefill");
    expect(funnelRunner).toContain("editedAnswerKeys.current.has(key)");
    expect(funnelRunner).toContain("geo_municipality_ibge_id: geoLocation?.id");
  });

  test("shared server verifier accepts IBGE/manual/GPS and binds IP locality to request headers", () => {
    expect(geoServer).toContain('source !== "ip" && source !== "ibge" && source !== "manual" && source !== "gps"');
    expect(geoServer).toContain('if (source === "ip")');
    expect(geoServer).toContain("resolveGeoIntelligenceMunicipality(city, state)");
    expect(geoServer).toContain("slugifyGeoIntelligenceCity");
  });

  test("Brazilian municipality/UF pairs are revalidated on the server", () => {
    expect(geoLead).toContain("submittedAnswers.municipalityIbgeId !== municipality.id");
    expect(dynamicFunnels).toContain("resolveGeoIntelligenceMunicipality(pair.city, state)");
    expect(portfolioLead).toContain("municipality.id !== data.municipalityIbgeId");
    expect(geoLead).toContain("sanitizePublicLeadGeoPayload");
    expect(geoLead).toContain("verifySubmittedGeoLocation");
    expect(geoLead).toContain("resolveRequestGeoLocation");
  });

  test("dynamic intake uses the compatibility gate before persistence", () => {
    expect(dynamicFunnels).toContain("validateGeoIntelligenceLocationAnswerCompleteness(questions, submittedAnswers, requestCountry)");
    expect(dynamicFunnels).not.toContain("[...locationFields.cityKeys, ...locationFields.combinedKeys]");
  });

  test("manual municipality selections update visitor context only for visitor-scoped fields", () => {
    expect(geoField).toContain('locationScope === "visitor"');
    expect(geoField).toContain("setManualLocation(municipality)");
    expect(geoField).toContain("setDetectedLocation(detected)");
    expect(geoField).not.toContain("autoDetected.current = null;");
    expect(geoField).toContain('onChangeRef.current({ ...municipality, source: "manual" })');
    expect(geoBusinessFunnel).toContain('locationScope="business"');
  });

  test("the contact form exposes a canonical manual correction path", () => {
    expect(contactForm).toContain("<GeoIntelligenceLocationField");
    expect(contactForm).toContain("onChange={handleLocationChange}");
    expect(contactForm).toContain("geo_municipality_ibge_id: verifiedLocation?.id");
    expect(contactForm).toContain("geo_location: verifiedLocation ?");
  });

  test("GPS cannot replace a newer manual edit inside the location field", () => {
    expect(geoField).toContain("interactionVersion.current !== interactionAtStart");
    expect(geoField).toContain("showGpsFallback");
  });

  test("choice-based locality questions only receive values present in their configured options", () => {
    expect(source("src/lib/geo-intelligence-location.ts")).toContain('question.type === "radio" || question.type === "select"');
    expect(source("src/lib/geo-intelligence-location.test.ts")).toContain("matches a detected city to the configured value");
  });

  test("direct funnel sessions persist only server-verified locality after asynchronous GeoIP resolution", () => {
    expect(funnelRunner).toContain("setSessionReady(true)");
    expect(funnelRunner).toContain("geo_location:");
    expect(visitorFunnel).toContain("verifySubmittedGeoIntelligenceLocation(data.geo_location)");
    expect(visitorFunnel).toContain("slugifyGeoIntelligenceCity(verifiedLocation.city)");
    expect(visitorFunnel).toContain("patch.origin_snapshot =");
    expect(visitorFunnel).toContain("patch.city_slug = citySlug");
    expect(visitorFunnel).not.toContain("patch.city_slug = data.geo_location.city_slug");
    expect(visitorFunnel).toContain("Geo metadata is optional");
  });

  test("business locality remains editable and the Chilean portfolio keeps its manual city field", () => {
    expect(portfolioDialog).toContain("<GeoIntelligenceLocationField");
    expect(portfolioDialog).toContain("{spanish ? (");
    expect(portfolioDialog).toContain("onChange={setLocation}");
  });

  test("Home chatbot stores the verified visitor municipality with the lead", () => {
    expect(homeChatbot).toContain("useGeoLocation");
    expect(homeChatbot).toContain("submitHomeChatbotLead");
    expect(homeChatbot).toContain("geoLocation: visitorLocation ?");
    expect(homeChatbot).not.toContain('supabase.from("dynamic_form_leads").insert');
    expect(geoLead).toContain("export const submitHomeChatbotLead");
    expect(geoLead).toContain("localidade_visitante:");
    expect(geoLead).toContain("geo_location: location ? serializeLeadGeoLocation(location) : null");
  });

  test("portfolio catalog preselects only a matching visitor city and UF", () => {
    expect(portfolioIndex).toContain("matchPortfolioRegionForVisitor");
    expect(portfolioIndex).toContain("regionManuallySelectedRef.current");
  });

  test("beauty booking uses shared Brazil locality and foreign-only fallback", () => {
    expect(beautyQuiz).toContain("visitorLocationStatus");
    expect(beautyQuiz).toContain('country !== "brazil" && country !== "brasil"');
  });

  test("Spanish hosted lead pre-fills city without overwriting a manual edit", () => {
    const hostDialog = source("src/components/site/PortfolioHostLeadDialog.tsx");
    expect(hostDialog).toContain("cityEditedRef.current");
    expect(hostDialog).toContain("getGeoForLead");
  });

  test("shared locality field uses visitor language by default and keeps business wording scoped", () => {
    expect(geoField).toContain('label ?? (locationScope === "business" ? "Cidade principal *" : "Cidade / UF *")');
    expect(geoField).toContain("Cidade e UF aproximadas detectadas automaticamente. Ajuste somente se necessário.");
  });

  test("Delícias da Cami consumes the root locality provider instead of a free-text city/UF input", () => {
    const deliciasPage = source("src/components/site/DeliciasDaCamiPage.tsx");
    const deliciasHandoff = source("src/lib/delicias-da-cami-handoff.server.ts");
    expect(deliciasPage).toContain("<GeoIntelligenceLocationField");
    expect(deliciasPage).toContain('locationScope="visitor"');
    expect(deliciasPage).toContain("municipalityIbgeId={deliveryLocation?.id??null}");
    expect(deliciasPage).not.toContain('value={city} onChange={(event)=>setCity(event.target.value)}');
    expect(deliciasHandoff).toContain("verifySubmittedGeoIntelligenceLocation");
    expect(deliciasHandoff).toContain("Selecione uma cidade/UF oficial");
  });


});
