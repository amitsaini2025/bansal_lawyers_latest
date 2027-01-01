import test from "node:test";
import assert from "node:assert/strict";
import { normalizeInternalHref, normalizeInternalPath } from "../lib/internal-links.ts";
import { sanitizeBlogHtml } from "../lib/blog/html.ts";

test("maps legacy success story and recent-cases paths", () => {
  assert.equal(normalizeInternalPath("/recent-cases"), "/success-stories");
  assert.equal(
    normalizeInternalPath("/recent-cases/thakur-v-minister-for-immigration-2025-student-visa"),
    "/success-stories/thakur-v-minister-for-immigration-2025-student-visa"
  );
  assert.equal(
    normalizeInternalPath("/thakur-v-minister-for-immigration-2025-student-visa"),
    "/success-stories/thakur-v-minister-for-immigration-2025-student-visa"
  );
});

test("maps legacy blog slugs and absolute same-site URLs", () => {
  assert.equal(
    normalizeInternalPath("/breaking-rental-agreement-early-in-australia"),
    "/blog/breaking-rental-agreement-early-in-australia"
  );
  assert.equal(
    normalizeInternalHref(
      "https://www.bansallawyers.com.au/dont-miss-out-why-the-new-subclass-482-sid-visa-is-the-fastest-way-to-work-and-stay-in-australia"
    ),
    "/blog/dont-miss-out-why-the-new-subclass-482-sid-visa-is-the-fastest-way-to-work-and-stay-in-australia"
  );
  assert.equal(
    normalizeInternalHref(
      "https://www.bansallawyers.com.au/breaking-australia-national-innovation-visa-set-to-revolutionize-immigration-in-2024"
    ),
    "/blog/breaking-australia-national-innovation-visa-set-to-revolutionize-immigration-in-2024"
  );
});

test("does not rewrite real service hub routes", () => {
  assert.equal(normalizeInternalPath("/indian-lawyers-melbourne"), "/indian-lawyers-melbourne");
  assert.equal(normalizeInternalPath("/contact"), "/contact");
});

test("sanitizeBlogHtml rewrites legacy anchors", () => {
  const html = sanitizeBlogHtml(
    '<a href="/recent-cases">cases</a> <a href="/thakur-v-minister-for-immigration-2025-student-visa">thakur</a>',
    { successStorySlugs: ["custom-story-slug"] }
  );
  assert.match(html, /href="\/success-stories"/);
  assert.match(html, /href="\/success-stories\/thakur-v-minister-for-immigration-2025-student-visa"/);
});