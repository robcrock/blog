import { loadCrafts, loadDesignSystemSamples, loadPosts } from "./load";
import type { Craft, DesignSystemSample, Post } from "./types";

export type { Craft, DesignSystemSample, MDXBody, Post } from "./types";

const isProduction = process.env.NODE_ENV === "production";

let postsCache: Post[] | undefined;
let craftsCache: Craft[] | undefined;
let samplesCache: DesignSystemSample[] | undefined;

export function getAllPosts(): Post[] {
  if (isProduction && postsCache) {
    return postsCache;
  }
  const posts = loadPosts();
  postsCache = posts;
  return posts;
}

export function getAllCrafts(): Craft[] {
  if (isProduction && craftsCache) {
    return craftsCache;
  }
  const crafts = loadCrafts();
  craftsCache = crafts;
  return crafts;
}

export function getDesignSystemSample(): DesignSystemSample {
  if (!(isProduction && samplesCache)) {
    samplesCache = loadDesignSystemSamples();
  }
  const sample = samplesCache?.[0];
  if (!sample) {
    throw new Error("Missing content/design-system sample");
  }
  return sample;
}
