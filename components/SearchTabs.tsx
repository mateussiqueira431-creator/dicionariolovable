import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/use-colors";

export type SearchType = "all" | "strong" | "translation" | "transliteration" | "hebrew" | "category";

interface SearchTabsProps {
  activeTab: SearchType;
  onTabChange: (tab: SearchType) => void;
}

const TABS: { id: SearchType; label: string; icon: string }[] = [
  { id: "all", label: "Tudo", icon: "🔍" },
  { id: "strong", label: "Strong", icon: "#" },
  { id: "translation", label: "Tradução", icon: "🇧🇷" },
  { id: "transliteration", label: "Translit.", icon: "🔤" },
  { id: "hebrew", label: "Hebraico", icon: "א" },
];

export function SearchTabs({ activeTab, onTabChange }: SearchTabsProps) {
  const colors = useColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.tabsScroll}>
        {TABS.map((tab) => (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            style={({ pressed }) => [
              styles.tab,
              activeTab === tab.id && [
                styles.activeTab,
                { backgroundColor: colors.primary },
              ],
              pressed && styles.tabPressed,
            ]}
          >
            <Text
              style={[
                styles.tabIcon,
                { color: activeTab === tab.id ? colors.background : colors.foreground },
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.tabLabel,
                {
                  color: activeTab === tab.id ? colors.background : colors.foreground,
                  fontWeight: activeTab === tab.id ? "700" : "500",
                },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 0.5,
    paddingVertical: 8,
  },
  tabsScroll: {
    flexDirection: "row",
    paddingHorizontal: 8,
    gap: 6,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  activeTab: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  tabPressed: {
    opacity: 0.7,
  },
  tabIcon: {
    fontSize: 14,
  },
  tabLabel: {
    fontSize: 12,
  },
});
