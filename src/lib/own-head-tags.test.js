import { test } from "node:test";
import assert from "node:assert/strict";
import { setsOwnHeadTags } from "../data/seo-pages.js";

test("RouteSeo leaves blog posts, case studies and newsletter issues to their own head tags (no noindex)", () => {
  assert.ok(setsOwnHeadTags("/resources/blogs/what-is-bpo"));
  assert.ok(setsOwnHeadTags("/resources/case-studies/some-case"));
  assert.ok(setsOwnHeadTags("/resources/newsletter/from-pilot-to-partnership-2026-10"));
  assert.ok(setsOwnHeadTags("/Resources/Newsletter/from-pilot-to-partnership-2026-10/"));
  assert.ok(!setsOwnHeadTags("/resources/newsletter"));
  assert.ok(!setsOwnHeadTags("/admin/dashboard/newsletter/list"));
  assert.ok(!setsOwnHeadTags("/not-a-page"));
});
