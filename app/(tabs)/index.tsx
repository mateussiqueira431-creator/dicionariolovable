import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
  BackHandler,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { WordCard } from "@/components/WordCard";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import { useColors } from "@/hooks/use-colors";
import { useSearchWords } from "@/hooks/use-search-words";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const colors = useColors();

  // Handle back button to clear search and return to home
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        // Always clear search when back is pressed, preventing app exit
        if (query.trim()) {
          setQuery("");
          return true; // Prevent default back behavior
        }
        // If search is already empty, allow normal back behavior
        return false;
      }
    );

    return () => backHandler.remove();
  }, [query]);

  const filtered = useSearchWords(query);

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.appTitle, { color: colors.primary }]}>
              אֱלֹהִים · Hebraico Bíblico
            </Text>
            <Text style={[styles.appSubtitle, { color: colors.muted }]}>
              {HEBREW_WORDS.length} palavras do Antigo Testamento
            </Text>
          </View>
        </View>
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.searchIcon, { color: colors.muted }]}>🔍</Text>
          <TextInput
            ref={(input) => {
              if (input && query === "") {
                // Auto-focus when search is cleared
                input.blur();
              }
            }}
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Buscar por palavra, transliteração, Strong Number..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      {/* Lista */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WordCard word={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📜</Text>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Nenhuma palavra encontrada
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
              Tente buscar por outro termo
            </Text>
          </View>
        }
        ListHeaderComponent={
          query.trim() && filtered.length > 0 ? (
            <Text style={[styles.resultsCount, { color: colors.muted }]}>
              {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
            </Text>
          ) : null
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    gap: 12,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  appTitle: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  appSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    padding: 0,
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 30,
  },
  resultsCount: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 8,
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 14,
  },
});
