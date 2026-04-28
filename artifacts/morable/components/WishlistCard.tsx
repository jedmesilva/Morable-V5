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
import { useColors } from "@/hooks/useColors";

interface Props {
  property: Property;
  width: number;
}

export function WishlistCard({ property, width }: Props) {
  const colors = useColors();
  const [saved, setSaved] = useState(true);
  const heart = "#e03a2e";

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
      <View style={styles.imageWrap}>
        <Image source={property.img} style={styles.image} />
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.95)"]}
          locations={[0.4, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Pressable
          onPress={() => setSaved((s) => !s)}
          hitSlop={6}
          style={({ pressed }) => [
            styles.heart,
            { opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Ionicons
            name={saved ? "heart" : "heart-outline"}
            size={18}
            color={saved ? heart : colors.textMuted}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyLeft}>
          <Text
            style={[styles.title, { color: colors.foreground }]}
            numberOfLines={1}
          >
            {property.name}
          </Text>
          <Text style={[styles.city, { color: colors.textMuted }]}>
            {property.city}
          </Text>
        </View>
        <View style={styles.bodyRight}>
          <Text style={[styles.price, { color: colors.accent }]}>
            {property.creditsPerDay} cr
          </Text>
          <Text style={[styles.priceUnit, { color: colors.textMuted }]}>
            por dia
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: "hidden",
  },
  imageWrap: {
    height: 160,
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  bodyLeft: {
    flex: 1,
  },
  bodyRight: {
    alignItems: "flex-end",
  },
  title: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    letterSpacing: -0.3,
    marginBottom: 3,
  },
  city: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
  },
  price: {
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
  },
  priceUnit: {
    fontFamily: "DMSans_500Medium",
    fontSize: 10,
    marginTop: 2,
  },
});
