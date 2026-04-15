import { useMemo } from "react";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import type { HebrewWord } from "@/types/word";

/**
 * Hook customizado para busca integrada de palavras hebraicas
 * Busca em todos os campos: hebraico, transliteração, tradução, Strong Number e categoria
 */
export function useSearchWords(query: string): HebrewWord[] {
  return useMemo(() => {
    if (!query.trim()) {
      return HEBREW_WORDS;
    }

    const q = query.toLowerCase().trim();

    return HEBREW_WORDS.filter((word) => {
      return (
        // Busca por hebraico
        word.hebrew.includes(query) ||
        // Busca por transliteração
        word.transliteration.toLowerCase().includes(q) ||
        // Busca por tradução
        word.translation.toLowerCase().includes(q) ||
        // Busca por Strong Number (ex: "H157", "157")
        (word.strongNumber?.toLowerCase().includes(q) ?? false) ||
        (word.strongNumber?.replace("H", "").toLowerCase().includes(q) ?? false) ||
        // Busca por categoria
        word.category.toLowerCase().includes(q)
      );
    });
  }, [query]);
}
