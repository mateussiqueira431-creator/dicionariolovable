import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { HebrewWord } from "@/types/word";
import { useFavorites } from "@/context/favorites-context";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface WordCardProps {
  word: HebrewWord;
}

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

export function WordCard({ word }: WordCardProps) {
  const router = useRouter();
  const { isFavorite } = useFavorites();
  const colors = useColors();
  const favorite = isFavorite(word.id);
  const categoryColor = CATEGORY_COLORS[word.category] ?? "#555";

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push({ pathname: "/word/[id]", params: { id: word.id } });
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={styles.leftAccent} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.hebrew, { color: colors.primary }]}>{word.hebrew}</Text>
          {favorite && (
            <Text style={styles.heartIcon}>♥</Text>
          )}
        </View>
        <Text style={[styles.transliteration, { color: colors.muted }]}>
          {word.transliteration}
        </Text>
        <Text style={[styles.translation, { color: colors.foreground }]}>
          {word.translation}
        </Text>
        <View style={styles.footer}>
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor + "22", borderColor: categoryColor + "44" }]}>
            <Text style={[styles.categoryText, { color: categoryColor }]}>{word.category}</Text>
          </View>
          {word.strongNumber && (
            <Text style={[styles.strongNumber, { color: colors.muted }]}>{word.strongNumber}</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  leftAccent: {
    width: 4,
    backgroundColor: "#8B6914",
  },
  content: {
    flex: 1,
    padding: 14,
    gap: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hebrew: {
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heartIcon: {
    fontSize: 18,
    color: "#C0392B",
  },
  transliteration: {
    fontSize: 13,
    fontStyle: "italic",
    marginTop: 2,
  },
  translation: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 2,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "600",
  },
  strongNumber: {
    fontSize: 11,
    fontStyle: "italic",
  },
});
