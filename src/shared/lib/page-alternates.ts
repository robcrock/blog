import type { Metadata } from "next";

export const rssAlternateTypes: NonNullable<
  NonNullable<Metadata["alternates"]>["types"]
> = {
  "application/rss+xml": "/rss.xml",
};

export function pageAlternates(
  canonical: string
): NonNullable<Metadata["alternates"]> {
  return {
    canonical,
    types: rssAlternateTypes,
  };
}
