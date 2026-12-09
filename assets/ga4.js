/* Analytics for the whole site (home and every /projects/<name> page).
   - Google Analytics 4: G-J1ERH7M2QW — sends exactly one page_view per page load.
   - Google Tag Manager: GTM-5NWJDNL9 — loaded for any other tags you add later.
     Do NOT add a Google Tag for G-J1ERH7M2QW inside Tag Manager, or page views will be counted twice.
   - Opt-out for your own visits: open any page with ?notrack=1 (undo with ?notrack=0). */
(function () {
  var GA_ID = "G-J1ERH7M2QW";
  var GTM_ID = "GTM-5NWJDNL9";
  try { if (localStorage.getItem("kd-notrack") === "1") return; } catch (e) {}
  if (window.__kdAnalytics) return; window.__kdAnalytics = true; // never load twice

  var m = location.pathname.match(/^\/projects\/([a-z0-9-]+)/);
  var pageInfo = { content_group: m ? "Case study" : "Home", project_slug: m ? m[1] : "(none)" };

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  // GA4
  var ga = document.createElement("script");
  ga.async = true;
  ga.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(ga);
  gtag("js", new Date());
  gtag("config", GA_ID, {
    page_title: document.title,
    page_location: location.origin + location.pathname + location.search, // no #section: one URL per page
    content_group: pageInfo.content_group,
    project_slug: pageInfo.project_slug
  });

  // Google Tag Manager
  dataLayer.push(pageInfo);
  dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  var gtm = document.createElement("script");
  gtm.async = true;
  gtm.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
  document.head.appendChild(gtm);
})();
