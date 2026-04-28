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
import { radii } from "@/constants/radii";
import { spacing, screenPadding } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";

const PROPERTY_GAP = 14;
const WISHLIST_GAP = 12;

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

        <View style={{ height: spacing.xxl + 4 }} />

        {/* Meus imóveis */}
        <View style={styles.sectionHeader}>
          <Text style={[text.sectionTitle, { color: colors.foreground }]}>
            Meus imóveis
          </Text>
          <View
            style={[
              styles.countChip,
              { backgroundColor: colors.accentBg },
            ]}
          >
            <Text style={[text.labelSemi, { color: colors.accent }]}>
              {PROPERTIES.length} ativos
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={propertyWidth + PROPERTY_GAP}
          snapToAlignment="start"
          contentContainerStyle={styles.carouselContent}
        >
          {PROPERTIES.map((p, i) => (
            <View
              key={p.id}
              style={{
                marginRight:
                  i === PROPERTIES.length - 1 ? screenPadding : PROPERTY_GAP,
              }}
            >
              <PropertyCard property={p} width={propertyWidth} />
            </View>
          ))}
        </ScrollView>

        {/* Lista de desejos */}
        <View style={[styles.sectionHeader, { marginTop: spacing.xxl }]}>
          <Text style={[text.sectionTitle, { color: colors.foreground }]}>
            Lista de desejos
          </Text>
          <Text style={[text.labelSemi, { color: colors.textMuted }]}>
            {WISHLIST.length} salvos
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={wishlistWidth + WISHLIST_GAP}
          snapToAlignment="start"
          contentContainerStyle={styles.carouselContent}
        >
          {WISHLIST.map((p) => (
            <View key={p.id} style={{ marginRight: WISHLIST_GAP }}>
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
            <Text style={[text.labelSemi, { color: colors.foreground }]}>
              Ver tudo
            </Text>
            <Feather name="arrow-right" size={14} color={colors.foreground} />
          </Pressable>
        </ScrollView>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    paddingBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: screenPadding,
    marginBottom: spacing.lg,
  },
  countChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  carouselContent: {
    paddingHorizontal: screenPadding,
    paddingVertical: spacing.xs,
  },
  viewAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignSelf: "center",
  },
});
