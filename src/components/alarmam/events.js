// Contrato dataLayer/gtag de analytics.ts. Somente os IDs existentes da
// 0web e somente com consentimento prévio. Não incluir href ou texto do link.
(() => {
  const w = window;
  const ids = document.currentScript.dataset;
  w.dataLayer ??= [];
  function emit(event, posicao) {
    const params = { slug: "alarmam", posicao };
    w.dataLayer.push({ event, ...params });
    w.gtag?.("event", event, params);
  }
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-posicao]");
    if (link)
      emit(link.protocol === "tel:" ? "phone_click" : "whatsapp_click", link.dataset.posicao);
  });
  try {
    const consent = JSON.parse(localStorage.getItem("0web_consent_v1") || "null");
    if (consent?.decided && consent.analytics_storage === "granted") {
      const ga = localStorage.getItem("0web_ga4_id") || ids.ga;
      const gtm = localStorage.getItem("0web_gtm_id") || ids.gtm;
      function load(path, id) {
        const tag = document.createElement("script");
        tag.async = true;
        tag.src = "https://www.googletagmanager.com/" + path + "?id=" + id;
        document.head.appendChild(tag);
      }
      w.gtag ??= function () {
        w.dataLayer.push(arguments);
      };
      w.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      w.gtag("js", new Date());
      if (/^GTM-[A-Z0-9]{5,}$/.test(gtm)) {
        w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        load("gtm.js", gtm);
      }
      if (/^G-[A-Z0-9]{6,}$/.test(ga)) {
        w.gtag("config", ga, {
          send_page_view: false,
          page_location: location.origin + location.pathname,
          allow_google_signals: false,
        });
        load("gtag/js", ga);
      }
    }
  } catch {
    /* O orçamento continua disponível com armazenamento bloqueado. */
  }
  emit("page_view", "pagina");
})();
