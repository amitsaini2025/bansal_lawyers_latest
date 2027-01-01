import assert from "node:assert/strict";
import test from "node:test";
import { homeForRole, parseWriterEmails, roleForEmail, writerEmails, writerMayManage } from "../lib/admin/access.ts";

process.env.ADMIN_OTP_EMAIL = "admin@example.com";
process.env.CONTENT_WRITER_EMAILS = "writer@example.com, extra.writer@example.com";

test("content writer emails are a role, and the principal address stays an admin", () => {
  const writers = parseWriterEmails(" Writer@Example.com , not-an-email, admin@example.com ");
  assert.deepEqual(writers, ["writer@example.com"]);
  assert.equal(roleForEmail("writer@example.com", writers), "writer");
  assert.equal(roleForEmail("admin@example.com", writers), "admin");
  assert.equal(roleForEmail("client@example.com", writers), null);
  assert.equal(roleForEmail("extra.writer@example.com", writerEmails()), "writer");
  assert.equal(roleForEmail("admin@example.com", writerEmails()), "admin");
});

test("writers manage blogs and success stories and land on the blog list", () => {
  assert.equal(writerMayManage("blogs"), true);
  assert.equal(writerMayManage("recent_cases"), true);
  assert.equal(writerMayManage("blog_categories"), false);
  assert.equal(homeForRole("writer"), "/admin/blogs");
  assert.equal(homeForRole("admin"), "/admin/dashboard");
});
