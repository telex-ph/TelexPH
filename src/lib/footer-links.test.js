// Footer link tests
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { FOOTER_COLUMNS, SERVICE_LABELS } from "../data/footer-links.js";
import { SERVICE_PAGES } from "../data/service-pages.js";
import { SEO_PAGES } from "../data/seo-pages.js";
import { ABOUT_PAGES } from "../data/about-pages.js";

const { redirects } = JSON.parse(fs.readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));
const links = FOOTER_COLUMNS.flatMap((c) => c.links);
const hrefs = links.map((l) => l.href);
const served = new Set([...SEO_PAGES.map((p) => p.path), ...ABOUT_PAGES.map((p) => p.path)]);
const redirected = new Set(redirects.map((r) => r.source.replace("{/}?", "")));

test("footer: three columns, in order", () => {
  assert.deepEqual(FOOTER_COLUMNS.map((c) => c.title), ["Services", "Resources", "Company"]);
});

test("footer: every service page is linked (so new SERVICE_PAGES appear without another edit)", () => {
  for (const p of SERVICE_PAGES) assert.ok(hrefs.includes(p.path), `missing service link ${p.path}`);
});

test("footer: links every page the T-022 checklist names", () => {
  const want = [
    "/services", "/logistics",
    "/about", "/platform", "/about/operations", "/about/compliance-security", "/about/hardware-infrastructure", "/location", "/contact",
    "/resources", "/resources/blogs", "/resources/newsletter", "/resources/industryusecase", "/faq", "/careers", "/apply",
  ];
  for (const h of want) assert.ok(hrefs.includes(h), `missing ${h}`);
});

test("footer: plain page URLs only, each a served page and not a redirect", () => {
  for (const h of hrefs) {
    assert.match(h, /^\/[a-z0-9/-]*$/, `not a plain page URL: ${h}`);
    assert.ok(served.has(h) || SERVICE_PAGES.some((p) => p.path === h), `not a known page: ${h}`);
    assert.ok(!redirected.has(h), `redirects in vercel.json: ${h}`);
  }
  assert.equal(new Set(hrefs).size, hrefs.length, "duplicate link");
});

test("footer: anchor text is Title Case words, never generic", () => {
  for (const l of links) {
    assert.ok(l.label.length > 2, `empty label for ${l.href}`);
    assert.doesNotMatch(l.label, /click here|read more|learn more/i);
    for (const w of l.label.split(" ")) assert.ok(/^[A-Z0-9]/.test(w) || ["a", "of", "to"].includes(w), `not Title Case: "${l.label}"`);
  }
});

test("footer: every service page has a label, and no label is stale", () => {
  assert.deepEqual(Object.keys(SERVICE_LABELS).sort(), SERVICE_PAGES.map((p) => p.path).sort());
});

test("footer: a new public page fails here until it is linked or excluded", () => {
  const notLinked = new Set(["/", "/resources/casestudiescarddetails", "/privacy-policy", "/terms-and-conditions", "/logistics/privacy-policy", "/logistics/terms-and-conditions"]);
  for (const p of [...SEO_PAGES, ...ABOUT_PAGES]) assert.ok(hrefs.includes(p.path) || notLinked.has(p.path) || p.path.startsWith("/careers/job-details"), `not in footer: ${p.path}`);
});
