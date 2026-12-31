import assert from "node:assert/strict";
import test from "node:test";
import {
  BLOG_ITEMS_PER_PAGE,
  blogTotalPages,
  resolveBlogPageParam,
} from "../lib/blog/pagination.ts";

test("blog listing uses six articles per page", () => {
  assert.equal(BLOG_ITEMS_PER_PAGE, 6);
  assert.equal(blogTotalPages(0), 1);
  assert.equal(blogTotalPages(6), 1);
  assert.equal(blogTotalPages(7), 2);
});

test("missing page is the first listing page", () => {
  assert.deepEqual(resolveBlogPageParam(undefined, 4), { status: "ok", page: 1 });
});

test("page=1 redirects to the canonical /blog URL", () => {
  assert.deepEqual(resolveBlogPageParam("1", 4), { status: "redirect" });
});

test("valid later pages are accepted", () => {
  assert.deepEqual(resolveBlogPageParam("2", 4), { status: "ok", page: 2 });
  assert.deepEqual(resolveBlogPageParam("4", 4), { status: "ok", page: 4 });
});

test("invalid or out-of-range page values are not found", () => {
  assert.deepEqual(resolveBlogPageParam("abc", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam("999", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam("0", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam("01", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam("2.5", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam("", 4), { status: "not-found" });
  assert.deepEqual(resolveBlogPageParam(["2", "3"], 4), { status: "not-found" });
});
