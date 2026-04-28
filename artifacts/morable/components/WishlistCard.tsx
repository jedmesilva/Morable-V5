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
      <Image source={property.img} style={styles.image} />

      <LinearGradient
        colors={[
          "rgba(0,0,0,0)",
          "rgba(0,0,0,0.15)",
          "rgba(0,0,0,0.55)",
          "rgba(0,0,0,0.85)",
        ]}
        locations={[0, 0.45, 0.75, 1]}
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

      <View style={styles.body}>
        <View style={styles.bodyLeft}>
          <Text style={styles.title} numberOfLines={1}>
            {property.name}
          </Text>
          <Text style={styles.city}>{property.city}</Text>
        </View>
        <View style={styles.bodyRight}>
          <Text style={styles.price}>{property.creditsPerDay} cr</Text>
          <Text style={styles.priceUnit}>por dia</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: "hidden",
    height: 240,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  heart: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
  },
  bodyLeft: {
    flex: 1,
  },
  bodyRight: {
    alignItems: "flex-end",
  },
  title: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 15,
    letterSpacing: -0.3,
    marginBottom: 3,
    color: "#ffffff",
  },
  city: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
  },
  price: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 14,
    color: "#ffffff",
  },
  priceUnit: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 10,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
});
