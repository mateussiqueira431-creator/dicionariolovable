import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { WordCard } from "@/components/WordCard";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import { useColors } from "@/hooks/use-colors";
import { SearchTabs, type SearchType } from "@/components/SearchTabs";
import { useSearchWords } from "@/hooks/use-search-words";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<SearchType>("all");
  const colors = useColors();

  const filtered = useSearchWords({ query, searchType });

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
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder={getPlaceholder(searchType)}
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
        {/* Search Type Tabs */}
        <SearchTabs activeTab={searchType} onTabChange={setSearchType} />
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
              {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""} ({getSearchTypeLabel(searchType)})
            </Text>
          ) : null
        }
      />
    </ScreenContainer>
  );
}

function getPlaceholder(searchType: SearchType): string {
  switch (searchType) {
    case "strong":
      return "Ex: H157, 157...";
    case "translation":
      return "Buscar por tradução...";
    case "transliteration":
      return "Buscar por transliteração...";
    case "hebrew":
      return "Buscar por hebraico...";
    case "category":
      return "Buscar por categoria...";
    default:
      return "Buscar por palavra, transliteração...";
  }
}

function getSearchTypeLabel(searchType: SearchType): string {
  switch (searchType) {
    case "strong":
      return "Strong Number";
    case "translation":
      return "Tradução";
    case "transliteration":
      return "Transliteração";
    case "hebrew":
      return "Hebraico";
    case "category":
      return "Categoria";
    default:
      return "Todos os campos";
  }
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
