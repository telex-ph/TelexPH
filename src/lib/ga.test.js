import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { gaPage, gaConversion } from "./ga.js";

const ID = "G-T67QB29X29";
const scripts = [];

function visit(url) {
  const { hostname, href } = new URL(url);
  globalThis.window ??= {};
  window.location = { hostname, href };
  globalThis.document = {
    createElement: () => ({}),
    head: { appendChild: (s) => scripts.push(s) }
  };
}
const calls = () => (window.dataLayer ?? []).map((a) => [...a]);
const events = () => calls().filter(([command]) => command === "event").map(([, name, params]) => ({ name, ...params }));

test("GA4: only on telexph.com, one tag, right events, no email, off in private areas", () => {
  visit("http://localhost:5173/");
  gaPage("/");
  gaConversion("Contact form");
  assert.equal(scripts.length, 0, "localhost must not load the tag");
  assert.equal(window.dataLayer, undefined);

  // Private landing
  for (const path of ["/admin", "/admin/dashboard", "/client/login", "/VirtualAssistant/activate", "/virtualassistant/activate", "/Admin/login", "/VirtualAssistant/login", "/VAdash/dashboard"]) {
    visit(`https://www.telexph.com${path}?token=secret`);
    gaPage(path);
    assert.equal(window[`ga-disable-${ID}`], true, path);
    assert.equal(scripts.length, 0, path);
  }

  visit("https://www.telexph.com/?utm_source=x");
  gaPage("/");
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${ID}`);
  assert.equal(window[`ga-disable-${ID}`], false);

  // Consent before config
  assert.deepEqual(calls().slice(0, 4).map((c) => c[0]), ["consent", "consent", "js", "config"]);
  const [everywhere, noCookies] = calls().slice(0, 2).map((c) => c[2]);
  assert.equal(everywhere.analytics_storage, "granted");
  assert.equal(noCookies.analytics_storage, "denied");
  for (const code of ["DE", "FR", "GB", "CH", "NO"]) assert.ok(noCookies.region.includes(code), code);
  assert.equal(noCookies.region.length, 32);
  for (const c of [everywhere, noCookies]) {
    for (const key of ["ad_storage", "ad_user_data", "ad_personalization"]) assert.equal(c[key], "denied", key);
  }
  assert.deepEqual(calls()[3], ["config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false }]);
  // Arrays are ignored
  for (const entry of window.dataLayer) assert.equal(Object.prototype.toString.call(entry), "[object Arguments]");

  visit("https://www.telexph.com/contact");
  gaPage("/contact");
  gaConversion("Contact form");
  gaConversion("Newsletter signup");
  gaConversion("Job application");
  assert.equal(scripts.length, 1, "the tag loads once");
  // No manual page_view
  assert.deepEqual(events(), [
    { name: "generate_lead", lead_source: "Contact form" },
    { name: "newsletter_signup" },
    { name: "job_application" }
  ]);

  // Off, then on
  for (const [path, off] of [["/client/login", true], ["/VirtualAssistant/VAforms", false], ["/admin/login", true], ["/faq", false]]) {
    gaPage(path);
    assert.equal(window[`ga-disable-${ID}`], off, path);
  }
});

test("GA4 is wired in: the email never reaches it, and the CSP allows it", () => {
  const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");
  assert.match(read("./track-conversion.js"), /gaConversion\(type\);/);
  assert.match(read("../components/SitePageViewTracker/SitePageViewTracker.jsx"), /gaPage\(pathname\)/);

  const csp = JSON.parse(read("../../vercel.json")).headers[0].headers.find((h) => h.key === "Content-Security-Policy").value;
  const sources = Object.fromEntries(csp.split(";").map((d) => d.trim().split(/\s+/)).map(([name, ...list]) => [name, list]));
  const tag = "https://www.googletagmanager.com";
  const hits = "https://*.google-analytics.com";
  assert.ok(sources["script-src"].includes(tag));
  for (const host of [tag, hits]) assert.ok(sources["img-src"].includes(host), host);
  for (const host of [tag, hits, "https://analytics.google.com", "https://*.analytics.google.com"]) assert.ok(sources["connect-src"].includes(host), host);
  assert.ok(!sources["script-src"].includes("'unsafe-inline'"));
});
