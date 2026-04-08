import { describe, it, expect } from "vitest";
import { HEBREW_WORDS, CATEGORIES } from "../constants/hebrew-words";

describe("Banco de Dados de Palavras Hebraicas", () => {
  it("deve conter pelo menos 20 palavras", () => {
    expect(HEBREW_WORDS.length).toBeGreaterThanOrEqual(20);
  });

  it("cada palavra deve ter todos os campos obrigatórios", () => {
    for (const word of HEBREW_WORDS) {
      expect(word.id).toBeTruthy();
      expect(word.hebrew).toBeTruthy();
      expect(word.transliteration).toBeTruthy();
      expect(word.translation).toBeTruthy();
      expect(word.category).toBeTruthy();
      expect(word.shortDescription).toBeTruthy();
      expect(word.fullContent).toBeTruthy();
      expect(word.references.length).toBeGreaterThan(0);
    }
  });

  it("todos os IDs devem ser únicos", () => {
    const ids = HEBREW_WORDS.map((w) => w.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("todas as categorias das palavras devem estar na lista de categorias", () => {
    for (const word of HEBREW_WORDS) {
      expect(CATEGORIES).toContain(word.category);
    }
  });

  it("deve conter a palavra Elohim", () => {
    const elohim = HEBREW_WORDS.find((w) => w.transliteration === "Elohim");
    expect(elohim).toBeDefined();
    expect(elohim?.hebrew).toBe("אֱלֹהִים");
    expect(elohim?.category).toBe("Nomes de Deus");
  });

  it("deve conter a palavra Shalom", () => {
    const shalom = HEBREW_WORDS.find((w) => w.transliteration === "Shalom");
    expect(shalom).toBeDefined();
    expect(shalom?.translation).toContain("Paz");
  });

  it("deve ter conteúdo completo com pelo menos 200 caracteres por palavra", () => {
    for (const word of HEBREW_WORDS) {
      expect(word.fullContent.length).toBeGreaterThan(200);
    }
  });

  it("deve ter pelo menos 2 referências bíblicas por palavra", () => {
    for (const word of HEBREW_WORDS) {
      expect(word.references.length).toBeGreaterThanOrEqual(2);
    }
  });
});
