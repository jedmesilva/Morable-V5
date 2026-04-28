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
import { useColors } from "@/hooks/useColors";

interface Props {
  property: Property;
  width: number;
}

export function PropertyCard({ property, width }: Props) {
  const colors = useColors();
  const isRes = property.type === "residencia";
  const tagBg = isRes ? colors.destructive : "#ffffff";
  const tagColor = isRes ? "#ffffff" : colors.foreground;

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

      <View style={[styles.tag, { backgroundColor: tagBg }]}>
        <Feather
          name={isRes ? "home" : "map-pin"}
          size={11}
          color={tagColor}
        />
        <Text style={[styles.tagText, { color: tagColor }]}>
          {isRes ? "Residência" : "Estadia"}
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyLeft}>
          <Text style={styles.title} numberOfLines={1}>
            {property.name}
          </Text>
          <Text style={styles.city}>{property.city}</Text>
        </View>
        <View style={styles.bodyRight}>
          <Text style={styles.price}>{property.creditsPerDay} créditos</Text>
          <Text style={styles.priceUnit}>por dia</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: "hidden",
    height: 320,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  tag: {
    position: "absolute",
    top: 14,
    left: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  tagText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 11,
  },
  body: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
  },
  bodyLeft: {
    flex: 1,
  },
  bodyRight: {
    alignItems: "flex-end",
  },
  title: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 18,
    letterSpacing: -0.3,
    marginBottom: 3,
    color: "#ffffff",
  },
  city: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
  },
  price: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 15,
    color: "#ffffff",
  },
  priceUnit: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 11,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
});
