import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

// Smoke test proving the Vitest pipeline works end to end.
// Real unit tests arrive with the /lib business logic (handicap math etc.).
describe("cn", () => {
  it("merges class names", () => {
    expect(cn("p-2", "font-bold")).toBe("p-2 font-bold");
  });

  it("lets later Tailwind classes win conflicts", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
