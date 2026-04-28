import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { Property } from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";

interface Props {
  property: Property;
  width: number;
}

const CARD_HEIGHT = 240;
const HEART_SIZE = 32;

export function WishlistCard({ property, width }: Props) {
  const colors = useColors();
  const [saved, setSaved] = useState(true);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        {
          width,
          backgroundColor: colors.surface,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <Image source={property.img} style={styles.image} />

      <LinearGradient
        colors={colors.imageOverlay}
        locations={colors.imageOverlayLocations}
        style={StyleSheet.absoluteFill}
      />

      <Pressable
        onPress={() => setSaved((s) => !s)}
        hitSlop={6}
        style={({ pressed }) => [
          styles.heart,
          { backgroundColor: colors.surfaceTranslucent, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Ionicons
          name={saved ? "heart" : "heart-outline"}
          size={18}
          color={saved ? colors.heart : colors.textMuted}
        />
      </Pressable>

      <View style={styles.body}>
        <View style={styles.bodyLeft}>
          <Text
            style={[text.cardTitleSm, styles.titleSpacing, { color: colors.onImage }]}
            numberOfLines={1}
          >
            {property.name}
          </Text>
          <Text style={[text.caption, { color: colors.onImageSoft }]}>
            {property.city}
          </Text>
        </View>
        <View style={styles.bodyRight}>
          <Text style={[text.bodyStrong, { color: colors.onImage }]}>
            {property.creditsPerDay} cr
          </Text>
          <Text style={[text.microSm, styles.priceUnit, { color: colors.onImageMuted }]}>
            por dia
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.xxl,
    overflow: "hidden",
    height: CARD_HEIGHT,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  heart: {
    position: "absolute",
    top: spacing.md,
    right: spacing.md,
    width: HEART_SIZE,
    height: HEART_SIZE,
    borderRadius: HEART_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: spacing.sm + 2,
  },
  bodyLeft: {
    flex: 1,
  },
  bodyRight: {
    alignItems: "flex-end",
  },
  titleSpacing: {
    marginBottom: 3,
  },
  priceUnit: {
    marginTop: 2,
  },
});
