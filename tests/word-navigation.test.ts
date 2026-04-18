import { describe, it, expect } from "vitest";
import { HEBREW_WORDS } from "@/constants/hebrew-words";

describe("Word Navigation", () => {
  it("should have all words with valid IDs", () => {
    HEBREW_WORDS.forEach((word) => {
      expect(word.id).toBeDefined();
      expect(typeof word.id).toBe("string");
      expect(word.id).toMatch(/^\d+$/);
    });
  });

  it("should find word by string ID", () => {
    const testId = "1";
    const word = HEBREW_WORDS.find((w) => w.id === testId);
    expect(word).toBeDefined();
    expect(word?.hebrew).toBe("אֱלֹהִים");
  });

  it("should find word by numeric ID converted to string", () => {
    const testId = String(1);
    const word = HEBREW_WORDS.find((w) => w.id === testId);
    expect(word).toBeDefined();
    expect(word?.hebrew).toBe("אֱלֹהִים");
  });

  it("should return undefined for non-existent ID", () => {
    const word = HEBREW_WORDS.find((w) => w.id === "99999");
    expect(word).toBeUndefined();
  });

  it("should have no duplicate IDs", () => {
    const ids = HEBREW_WORDS.map((w) => w.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  it("should have sequential IDs from 1 to total count", () => {
    const ids = HEBREW_WORDS.map((w) => parseInt(w.id, 10)).sort((a, b) => a - b);
    const expectedIds = Array.from({ length: HEBREW_WORDS.length }, (_, i) => i + 1);
    expect(ids).toEqual(expectedIds);
  });
});
