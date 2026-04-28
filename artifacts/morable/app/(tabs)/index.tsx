import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { CreditSection } from "@/components/CreditSection";
import { Header } from "@/components/Header";
import { PropertyCard } from "@/components/PropertyCard";
import { WishlistCard } from "@/components/WishlistCard";
import { PROPERTIES, WISHLIST } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const containerWidth = Math.min(width, 420);
  const propertyWidth = Math.min(containerWidth - 72, 348);
  const wishlistWidth = Math.min(containerWidth - 96, 300);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <CreditSection />

        <View style={{ height: 28 }} />

        {/* Meus imóveis */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Meus imóveis
          </Text>
          <View
            style={[
              styles.countChip,
              { backgroundColor: colors.accentBg },
            ]}
          >
            <Text style={[styles.countChipText, { color: colors.accent }]}>
              {PROPERTIES.length} ativos
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={propertyWidth + 14}
          snapToAlignment="start"
          contentContainerStyle={styles.carouselContent}
        >
          {PROPERTIES.map((p, i) => (
            <View
              key={p.id}
              style={{ marginRight: i === PROPERTIES.length - 1 ? 24 : 14 }}
            >
              <PropertyCard property={p} width={propertyWidth} />
            </View>
          ))}
        </ScrollView>

        {/* Lista de desejos */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Lista de desejos
          </Text>
          <Text style={[styles.savedText, { color: colors.textMuted }]}>
            {WISHLIST.length} salvos
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={wishlistWidth + 12}
          snapToAlignment="start"
          contentContainerStyle={styles.carouselContent}
        >
          {WISHLIST.map((p) => (
            <View key={p.id} style={{ marginRight: 12 }}>
              <WishlistCard property={p} width={wishlistWidth} />
            </View>
          ))}
          <Pressable
            style={({ pressed }) => [
              styles.viewAll,
              {
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={[styles.viewAllText, { color: colors.foreground }]}
            >
              Ver tudo
            </Text>
            <Feather name="arrow-right" size={14} color={colors.foreground} />
          </Pressable>
        </ScrollView>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 18,
    letterSpacing: -0.4,
  },
  countChip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 99,
  },
  countChipText: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 13,
  },
  savedText: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 13,
  },
  carouselContent: {
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
  viewAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignSelf: "center",
  },
  viewAllText: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 13,
  },
});
