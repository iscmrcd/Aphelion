import assert from "node:assert/strict";
import { test } from "node:test";
import { BLOG_POSTS, postSeoEn } from "./blog-data";
import { BLOG_SEO_EN } from "./blog-seo-en";

test("every English post has a unique title within 60 characters and a description within 160", () => {
  const titles = new Set<string>();
  const long: string[] = [];
  for (const post of BLOG_POSTS) {
    const { title, description } = postSeoEn(post);
    if (title.length > 60) long.push(`${post.slug}: title ${title.length}`);
    if (description.length > 160) long.push(`${post.slug}: description ${description.length}`);
    assert.ok(!titles.has(title), `duplicate title ${title}`);
    titles.add(title);
  }
  assert.deepEqual(long, []);
});

test("overrides only exist for real posts", () => {
  const slugs = new Set(BLOG_POSTS.map((post) => post.slug));
  assert.deepEqual(Object.keys(BLOG_SEO_EN).filter((slug) => !slugs.has(slug)), []);
});
