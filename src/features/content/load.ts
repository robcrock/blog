import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import type { Craft, DesignSystemSample, Post } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");
const WORDS_PER_MINUTE = 200;

type Frontmatter = Record<string, unknown>;

function listMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listMdxFiles(fullPath));
    } else if (entry.name.endsWith(".mdx")) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

function slugFromFile(collectionDir: string, filePath: string): string {
  return path
    .relative(collectionDir, filePath)
    .replace(/\\/g, "/")
    .replace(/\.mdx$/, "");
}

function readingTime(raw: string): number {
  return Math.ceil(raw.split(/\s+/).length / WORDS_PER_MINUTE);
}

function toIsoDate(value: unknown, filePath: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === "string" && value.length > 0) {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  throw new Error(`Invalid date in ${filePath}`);
}

function requiredString(
  data: Frontmatter,
  key: string,
  filePath: string
): string {
  const value = data[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Missing ${key} in ${filePath}`);
  }
  return value;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function optionalStringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }
  return value.filter((item): item is string => typeof item === "string");
}

function publishedFlag(value: unknown): boolean {
  return value !== false;
}

function readDocument(filePath: string): { data: Frontmatter; raw: string } {
  const source = fs.readFileSync(filePath, "utf8");
  const parsed = matter(source);
  return { data: parsed.data as Frontmatter, raw: parsed.content };
}

function loadCollection<T>(
  collection: string,
  mapDocument: (filePath: string, slug: string) => T
): T[] {
  const collectionDir = path.join(CONTENT_DIR, collection);
  return listMdxFiles(collectionDir).map((filePath) =>
    mapDocument(filePath, slugFromFile(collectionDir, filePath))
  );
}

export function loadPosts(): Post[] {
  return loadCollection("posts", (filePath, slug) => {
    const { data, raw } = readDocument(filePath);
    return {
      title: requiredString(data, "title", filePath),
      topic: requiredString(data, "topic", filePath),
      date: toIsoDate(data.date, filePath),
      description: optionalString(data.description),
      published: publishedFlag(data.published),
      body: { raw },
      slug,
      url: `/posts/${slug}`,
      readingTime: readingTime(raw),
    };
  });
}

export function loadCrafts(): Craft[] {
  return loadCollection("craft", (filePath, slug) => {
    const { data, raw } = readDocument(filePath);
    return {
      title: requiredString(data, "title", filePath),
      date: toIsoDate(data.date, filePath),
      description: requiredString(data, "description", filePath),
      video: optionalString(data.video),
      poster: optionalString(data.poster),
      image: optionalString(data.image),
      tags: optionalStringList(data.tags),
      published: publishedFlag(data.published),
      body: { raw },
      slug,
      url: `/craft/${slug}`,
      readingTime: readingTime(raw),
    };
  });
}

export function loadDesignSystemSamples(): DesignSystemSample[] {
  return loadCollection("design-system", (filePath) => {
    const { data, raw } = readDocument(filePath);
    return {
      title: requiredString(data, "title", filePath),
      body: { raw },
    };
  });
}
