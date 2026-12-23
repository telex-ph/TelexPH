import { TRACKED_HOST } from "./page-view-session.js";
// Google Analytics 4
const GA_ID = "G-T67QB29X29";
// Any letter case
const PRIVATE_PATH = /^\/(admin|client|virtualassistant|vadash|api)/i;
const APPLY_FORM = /^\/VirtualAssistant\/VAforms\/?$/i;
const LEADS = ["Contact form", "Funnel audit request"];
// No consent banner
const NO_COOKIE_REGIONS = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");
let started = false;
const isTracked = () => typeof window !== "undefined" && TRACKED_HOST.test(window.location?.hostname);
// Arrays are ignored
function gtag() {
  window.dataLayer.push(arguments);
}
function start() {
  if (started) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  const noAds = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  gtag("consent", "default", { ...noAds, analytics_storage: "granted" });
  gtag("consent", "default", { ...noAds, analytics_storage: "denied", region: NO_COOKIE_REGIONS });
  gtag("js", new Date());
  gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}
function gaPage(pathname) {
  if (!isTracked()) return;
  const isPrivate = PRIVATE_PATH.test(pathname) && !APPLY_FORM.test(pathname);
  window[`ga-disable-${GA_ID}`] = isPrivate;
  if (!isPrivate) start();
}
// Never send emails
function gaConversion(type) {
  if (!isTracked()) return;
  start();
  if (LEADS.includes(type)) gtag("event", "generate_lead", { lead_source: type });
  else gtag("event", type.toLowerCase().replace(/ /g, "_"), {});
}
export {
  PRIVATE_PATH,
  gaConversion,
  gaPage
};
