import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import {
  BLOG_FULL,
  BLOG_THUMB,
  coverSize,
  deleteBlogUploads,
  duplicateStoredPhoto,
  photoTopicSlug,
  renamedUploadPath,
  renderBlogPhoto,
  storeBlogPhoto,
} from "../lib/blog/photo.ts";

test("keeps a 16:9 crop and does not enlarge a smaller photo", () => {
  assert.deepEqual(coverSize(1920, 1080, BLOG_FULL.width, BLOG_FULL.height), { width: 1600, height: 900 });
  assert.deepEqual(coverSize(1920, 1080, BLOG_THUMB.width, BLOG_THUMB.height), { width: 960, height: 540 });
  assert.deepEqual(coverSize(1000, 1000, BLOG_FULL.width, BLOG_FULL.height), { width: 1000, height: 563 });
});

test("turns a photo into two WebP files at the list and article sizes", async () => {
  const source = await sharp({
    create: { width: 2000, height: 1400, channels: 3, background: { r: 20, g: 50, b: 90 } },
  })
    .jpeg()
    .toBuffer();
  const rendered = await renderBlogPhoto(source);
  const thumb = await sharp(rendered.thumb).metadata();
  const full = await sharp(rendered.full).metadata();
  assert.equal(thumb.format, "webp");
  assert.equal(full.format, "webp");
  assert.equal(thumb.width, BLOG_THUMB.width);
  assert.equal(thumb.height, BLOG_THUMB.height);
  assert.equal(full.width, BLOG_FULL.width);
  assert.equal(full.height, BLOG_FULL.height);
  assert.ok(rendered.thumb.length < source.length);
  assert.ok(rendered.full.length < source.length);
});

test("names photos from the topic slug and keeps long names intact", () => {
  assert.equal(photoTopicSlug("police-questioning-rights-victoria"), "police-questioning-rights-victoria");
  assert.equal(
    photoTopicSlug("child-custody-when-one-parent-wants-to-move-to-india"),
    "child-custody-when-one-parent-wants-to-move-to-india"
  );
  assert.equal(
    photoTopicSlug("https://www.bansallawyers.com.au/blog/police-questioning-rights-victoria"),
    "police-questioning-rights-victoria"
  );
  assert.equal(
    photoTopicSlug("https-www-bansallawyers-com-au-blog-police-questioning-rights-victoria"),
    "police-questioning-rights-victoria"
  );
});

test("plans a topic filename and keeps the old file when copying", () => {
  const current = "/media/blog/https-www-bansallawyers-com-au-blog-poli-6e91e839.webp";
  assert.equal(
    renamedUploadPath(current, "police-questioning-rights-victoria"),
    "/media/blog/police-questioning-rights-victoria-6e91e839.webp"
  );
  assert.equal(
    renamedUploadPath(
      "/media/blog/child-custody-when-one-parent-wants-to-m-9d80836a-thumb.webp",
      "child-custody-when-one-parent-wants-to-move-to-india"
    ),
    "/media/blog/child-custody-when-one-parent-wants-to-move-to-india-9d80836a-thumb.webp"
  );
  assert.equal(
    renamedUploadPath("/media/blog/police-questioning-rights-victoria-6e91e839.webp", "police-questioning-rights-victoria"),
    "/media/blog/police-questioning-rights-victoria-6e91e839.webp"
  );
});

test("stores a new photo under the full topic slug", async () => {
  const source = await sharp({
    create: { width: 2000, height: 1400, channels: 3, background: { r: 20, g: 50, b: 90 } },
  })
    .jpeg()
    .toBuffer();
  const saved = await storeBlogPhoto(
    source,
    "https://www.bansallawyers.com.au/blog/police-questioning-rights-victoria"
  );
  try {
    assert.match(saved.full, /^\/media\/blog\/police-questioning-rights-victoria-[a-f0-9]{8}\.webp$/);
    assert.match(saved.thumb, /^\/media\/blog\/police-questioning-rights-victoria-[a-f0-9]{8}-thumb\.webp$/);
  } finally {
    await deleteBlogUploads([saved.full, saved.thumb]);
  }
});

test("copies a badly named photo to the topic name and leaves the original", async () => {
  const source = await sharp({
    create: { width: 2000, height: 1400, channels: 3, background: { r: 20, g: 50, b: 90 } },
  })
    .jpeg()
    .toBuffer();
  const saved = await storeBlogPhoto(source, "police-questioning-rights-victoria");
  const oldFull = saved.full.replace(
    /police-questioning-rights-victoria-([a-f0-9]{8})\.webp$/,
    "https-www-bansallawyers-com-au-blog-poli-$1.webp"
  );
  const result = await duplicateStoredPhoto(saved.full, oldFull);
  const restored = await duplicateStoredPhoto(oldFull, saved.full);
  try {
    assert.equal(result, "copied");
    assert.equal(restored, "present");
  } finally {
    await deleteBlogUploads([saved.full, saved.thumb, oldFull]);
  }
});

test("rejects a photo that is too small to crop sharply", async () => {
  const source = await sharp({
    create: { width: 400, height: 300, channels: 3, background: { r: 1, g: 1, b: 1 } },
  })
    .png()
    .toBuffer();
  await assert.rejects(renderBlogPhoto(source), /960×540/);
});
