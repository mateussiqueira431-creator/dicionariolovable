export type WordCategory =
  | "Nomes de Deus"
  | "Adoração"
  | "Salvação"
  | "Aliança"
  | "Profecia"
  | "Criação"
  | "Sabedoria"
  | "Justiça"
  | "Amor"
  | "Fé"
  | "Santidade"
  | "Oração"
  | "Diversos"
  | "Personagens Bíblicos"
  | "Lugares"
  | "Objetos"
  | "Pecado"
  | "Arrependimento"
  | "Conflito";

export interface HebrewWord {
  id: string;
  hebrew: string;
  transliteration: string;
  translation: string;
  strongNumber?: string;
  category: WordCategory;
  shortDescription: string;
  fullContent: string;
  references: string[];
}
