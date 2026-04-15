import { useMemo } from "react";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import type { HebrewWord } from "@/types/word";

export interface SearchFilters {
  query: string;
  searchType: "all" | "strong" | "translation" | "transliteration" | "hebrew" | "category";
}

/**
 * Hook customizado para busca avançada de palavras hebraicas
 * Suporta busca por Strong Number, tradução, transliteração, hebraico e categoria
 */
export function useSearchWords(filters: SearchFilters): HebrewWord[] {
  return useMemo(() => {
    const { query, searchType } = filters;

    if (!query.trim()) {
      return HEBREW_WORDS;
    }

    const q = query.toLowerCase().trim();

    return HEBREW_WORDS.filter((word) => {
      switch (searchType) {
        // Busca por Strong Number (ex: "H157", "157")
        case "strong":
          return (word.strongNumber?.toLowerCase().includes(q) ?? false) || 
                 (word.strongNumber?.replace("H", "").toLowerCase().includes(q) ?? false);

        // Busca por tradução
        case "translation":
          return word.translation.toLowerCase().includes(q);

        // Busca por transliteração
        case "transliteration":
          return word.transliteration.toLowerCase().includes(q);

        // Busca por hebraico
        case "hebrew":
          return word.hebrew.includes(query);

        // Busca por categoria
        case "category":
          return word.category.toLowerCase().includes(q);

        // Busca em todos os campos (padrão)
        case "all":
        default:
          return (
            word.hebrew.includes(query) ||
            word.transliteration.toLowerCase().includes(q) ||
            word.translation.toLowerCase().includes(q) ||
            (word.strongNumber?.toLowerCase().includes(q) ?? false) ||
            word.category.toLowerCase().includes(q)
          );
      }
    });
  }, [filters]);
}
