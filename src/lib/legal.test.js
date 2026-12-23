// Legal page tests
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PRIVACY, TERMS } from "../data/legal.js";
import { findSeoPage } from "../data/seo-pages.js";

const textOf = (doc) => JSON.stringify(doc);

test("legal: every section of the approved documents is there, with unique ids", () => {
  assert.equal(PRIVACY.sections.length, 18);
  assert.equal(TERMS.sections.length, 15);
  for (const doc of [PRIVACY, TERMS]) {
    assert.equal(new Set(doc.sections.map((s) => s.id)).size, doc.sections.length, "duplicate section id");
    for (const s of doc.sections) assert.ok(s.blocks.length > 0, `empty section: ${s.heading}`);
  }
});

test("legal: telexph.com facts only, nothing left over from intl or the draft", () => {
  for (const doc of [PRIVACY, TERMS]) {
    assert.doesNotMatch(textOf(doc), /950 4196|careers@|ISO|Terms of Service|TelexPH International|\[publish date\]|✎| \| /);
    assert.match(textOf(doc), /\(044\) 325 2836/);
    assert.match(textOf(doc), /business@telexph\.com/);
  }
  assert.match(textOf(PRIVACY), /compliance@telexph\.com/);
});

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");

test("legal: footer bottom bar links each label to its own page, and both are known pages", () => {
  const footer = read("../components/Footer/FooterBottom.jsx");
  assert.ok(footer.includes(`privacyHref = "${PRIVACY.path}"`), "Privacy Policy link");
  assert.ok(footer.includes(`termsHref = "${TERMS.path}"`), "Terms and Conditions link");
  for (const doc of [PRIVACY, TERMS]) assert.ok(findSeoPage(doc.path), `no SEO entry: ${doc.path}`);
});

test("legal: each route opens its page, and each page shows its own document and links the other", () => {
  const app = read("../App.jsx");
  for (const [doc, page, name, other] of [[PRIVACY, "SitePrivacy", "PRIVACY", "TERMS"], [TERMS, "SiteTerms", "TERMS", "PRIVACY"]]) {
    assert.ok(app.includes(`<Route path="${doc.path}" element={<${page} />} />`), `no route: ${doc.path}`);
    assert.ok(read(`../pages/${page}.jsx`).includes(`doc={${name}} other={${other}}`), `wrong document: ${page}`);
  }
});

test("legal: page file names avoid ad-blocker rules such as /privacypolicy.js", () => {
  const files = fs.readdirSync(new URL("../pages/", import.meta.url));
  assert.deepEqual(files.filter((f) => /^(new)?privacy[-_]?policy\./i.test(f)), []);
});
