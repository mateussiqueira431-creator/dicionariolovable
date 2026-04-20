import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { WordCard } from "@/components/WordCard";
import { HEBREW_WORDS, CATEGORIES } from "@/constants/hebrew-words";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

const CATEGORY_COLORS: Record<string, string> = {
  "Nomes de Deus": "#8B1A1A",
  "Adoração": "#7B4F12",
  "Salvação": "#1A5C2A",
  "Aliança": "#1A3A6B",
  "Profecia": "#4A1A7B",
  "Criação": "#1A6B5C",
  "Sabedoria": "#6B5C1A",
  "Justiça": "#1A4A6B",
  "Amor": "#8B1A4A",
  "Fé": "#3A5C1A",
  "Santidade": "#6B3A1A",
  "Oração": "#1A5C6B",
  "Personagens Bíblicos": "#5C3A1A",
  "Lugares": "#2A5C6B",
};

export default function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const colors = useColors();

  const filtered = useMemo(() => {
    if (!selectedCategory) return HEBREW_WORDS;
    return HEBREW_WORDS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryPress = (cat: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedCategory((prev) => (prev === cat ? null : cat));
  };

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.primary }]}>Explorar por Categoria</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Selecione uma categoria para filtrar as palavras
        </Text>
      </View>

      {/* Chips de Categoria */}
      <View style={[styles.chipsWrapper, { borderBottomColor: colors.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedCategory(null);
            }}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: !selectedCategory ? colors.primary : colors.surface,
                borderColor: !selectedCategory ? colors.primary : colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.chipText,
                { color: !selectedCategory ? colors.background : colors.foreground },
              ]}
            >
              Todas
            </Text>
          </Pressable>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const catColor = CATEGORY_COLORS[cat] ?? "#555";
            return (
              <Pressable
                key={cat}
                onPress={() => handleCategoryPress(cat)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: isSelected ? catColor : colors.surface,
                    borderColor: isSelected ? catColor : colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isSelected ? "#FFF" : colors.foreground },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Contagem */}
      <Text style={[styles.countText, { color: colors.muted }]}>
        {filtered.length} palavra{filtered.length !== 1 ? "s" : ""}
        {selectedCategory ? ` em "${selectedCategory}"` : " no total"}
      </Text>

      {/* Lista */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WordCard word={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📂</Text>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Nenhuma palavra nesta categoria
            </Text>
          </View>
        }
      />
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
  chipsWrapper: {
    borderBottomWidth: 0.5,
  },
  chipsContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    flexDirection: "row",
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 4,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
  },
  countText: {
    fontSize: 12,
    textAlign: "center",
    paddingVertical: 8,
  },
  listContent: {
    paddingBottom: 30,
  },
  emptyContainer: {
    alignItems: "center",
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
});
