import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Share,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { HEBREW_WORDS } from "@/constants/hebrew-words";
import { useFavorites } from "@/context/favorites-context";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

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
};

export default function WordDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const colors = useColors();

  // Validar ID antes de procurar
  if (!id || typeof id !== "string" || id.trim() === "") {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text style={{ color: colors.foreground, fontSize: 16 }}>
          ID da palavra inválido.
        </Text>
      </ScreenContainer>
    );
  }

  // Procurar palavra com ID validado
  const word = HEBREW_WORDS.find((w) => w && w.id === id.trim());

  if (!word || !word.id) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text style={{ color: colors.foreground, fontSize: 16 }}>
          Palavra não encontrada (ID: {id}).
        </Text>
      </ScreenContainer>
    );
  }

  const favorite = isFavorite(word.id);
  const categoryColor = CATEGORY_COLORS[word.category] ?? "#555";

  const handleFavorite = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    toggleFavorite(word.id);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${word.hebrew} (${word.transliteration})\n"${word.translation}"\n\n${word.shortDescription}\n\nHebraico Bíblico App`,
        title: `${word.transliteration} — Hebraico Bíblico`,
      });
    } catch {
      // ignore
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View style={[styles.topBar, { borderBottomColor: colors.border }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text style={[styles.iconBtnText, { color: colors.primary }]}>‹ Voltar</Text>
        </Pressable>
        <View style={styles.topActions}>
          <Pressable
            onPress={handleShare}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.iconBtnText, { color: colors.primary }]}>Compartilhar</Text>
          </Pressable>
          <Pressable
            onPress={handleFavorite}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.heartBtn, { color: favorite ? "#C0392B" : colors.muted }]}>
              {favorite ? "♥" : "♡"}
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={[styles.hero, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.hebrewLarge, { color: colors.primary }]}>{word.hebrew}</Text>
          <Text style={[styles.translitBig, { color: colors.muted }]}>{word.transliteration}</Text>
          <Text style={[styles.translationBig, { color: colors.foreground }]}>{word.translation}</Text>
          <View style={styles.badges}>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor + "22", borderColor: categoryColor + "55" }]}>
              <Text style={[styles.categoryText, { color: categoryColor }]}>{word.category}</Text>
            </View>
            {word.strongNumber && (
              <View style={[styles.strongBadge, { backgroundColor: colors.border }]}>
                <Text style={[styles.strongText, { color: colors.muted }]}>{word.strongNumber}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Descrição Curta */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Resumo</Text>
          <Text style={[styles.shortDesc, { color: colors.foreground }]}>{word.shortDescription}</Text>
        </View>

        {/* Conteúdo Completo */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Estudo Aprofundado</Text>
          {word.fullContent.split("\n\n").map((paragraph, idx) => (
            <Text key={idx} style={[styles.paragraph, { color: colors.foreground }]}>
              {paragraph}
            </Text>
          ))}
        </View>

        {/* Referências Bíblicas */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Referências Bíblicas</Text>
          <View style={styles.refsContainer}>
            {word.references.map((ref, idx) => (
              <View key={idx} style={[styles.refBadge, { backgroundColor: colors.border }]}>
                <Text style={[styles.refText, { color: colors.foreground }]}>{ref}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  iconBtnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  heartBtn: {
    fontSize: 22,
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 40,
    gap: 12,
  },
  hero: {
    marginHorizontal: 16,
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    gap: 6,
  },
  hebrewLarge: {
    fontSize: 52,
    fontWeight: "700",
    letterSpacing: 2,
    textAlign: "center",
  },
  translitBig: {
    fontSize: 18,
    fontStyle: "italic",
    textAlign: "center",
  },
  translationBig: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 4,
  },
  badges: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "700",
  },
  strongBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  strongText: {
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  shortDesc: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 24,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
  },
  refsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  refBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  refText: {
    fontSize: 13,
    fontWeight: "600",
  },
  bottomSpacer: {
    height: 20,
  },
});
