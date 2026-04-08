import React, { useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { WordCard } from "@/components/WordCard";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import { useFavorites } from "@/context/favorites-context";
import { useColors } from "@/hooks/use-colors";

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const colors = useColors();

  const favoriteWords = useMemo(
    () => HEBREW_WORDS.filter((w) => favorites.includes(w.id)),
    [favorites]
  );

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.primary }]}>♥ Meus Favoritos</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          {favoriteWords.length > 0
            ? `${favoriteWords.length} palavra${favoriteWords.length !== 1 ? "s" : ""} salva${favoriteWords.length !== 1 ? "s" : ""}`
            : "Nenhuma palavra salva ainda"}
        </Text>
      </View>

      {favoriteWords.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>📜</Text>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Nenhum favorito ainda
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
            Toque no ícone ♡ na tela de uma palavra para salvá-la aqui.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteWords}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <WordCard word={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 0.5,
    gap: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 13,
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 30,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
