import { expect, it } from "vitest";

import { cn } from "./cn";

it("keeps a type role when a text color follows it", () => {
  expect(cn("text-title", "text-muted-foreground")).toBe(
    "text-title text-muted-foreground"
  );
  expect(cn("text-label", "text-foreground")).toBe("text-label text-foreground");
  expect(cn("text-display", "text-link")).toBe("text-display text-link");
});

it("lets a later type role replace an earlier one", () => {
  expect(cn("text-body", "text-ui")).toBe("text-ui");
  expect(cn("text-sm", "text-ui")).toBe("text-ui");
});
