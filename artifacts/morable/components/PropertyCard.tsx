import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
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

const CARD_HEIGHT = 320;

export function PropertyCard({ property, width }: Props) {
  const colors = useColors();
  const isRes = property.type === "residencia";
  const tagBg = isRes ? colors.foreground : colors.surface;
  const tagColor = isRes ? colors.onAccent : colors.foreground;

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

      <View style={[styles.tag, { backgroundColor: tagBg }]}>
        <Feather
          name={isRes ? "home" : "map-pin"}
          size={11}
          color={tagColor}
        />
        <Text style={[text.tag, { color: tagColor }]}>
          {isRes ? "Residência" : "Estadia"}
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyLeft}>
          <Text
            style={[text.cardTitle, styles.titleSpacing, { color: colors.onImage }]}
            numberOfLines={1}
          >
            {property.name}
          </Text>
          <Text style={[text.label, { color: colors.onImageSoft }]}>
            {property.city}
          </Text>
        </View>
        <View style={styles.bodyRight}>
          <Text style={[text.priceMd, { color: colors.onImage }]}>
            {property.creditsPerDay} créditos
          </Text>
          <Text style={[text.micro, styles.priceUnit, { color: colors.onImageMuted }]}>
            por dia
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.xxxl,
    overflow: "hidden",
    height: CARD_HEIGHT,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  tag: {
    position: "absolute",
    top: spacing.md + 2,
    left: spacing.md + 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  body: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg + 2,
    paddingTop: spacing.lg + 2,
    paddingBottom: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: spacing.md,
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
