// Apply page tests
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");

test("apply: no form of its own, only a link to the working application form", () => {
  const page = read("../pages/Apply.jsx");
  assert.doesNotMatch(page, /<(form|input|select|textarea)\b/, "a form here is not connected to the API");
  assert.ok(page.includes('href="/VirtualAssistant/VAforms"'), "no link to the application form");
});

test("apply: the application form is public and posts to the applicants API", () => {
  const app = read("../App.jsx");
  const portal = app.slice(app.indexOf('<Route path="/VirtualAssistant">'));
  const form = portal.indexOf('path="VAforms"');
  assert.ok(form > 0 && form < portal.indexOf("<ProtectedRoute"), "VAforms route is missing or needs a login");
  assert.match(read("../pages/VirtualAssistant/VAforms/Page.jsx"), /\/applicants`,\s*\{ method: "POST"/);
});
