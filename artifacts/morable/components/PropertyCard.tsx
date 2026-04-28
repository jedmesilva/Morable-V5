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
  const tagColor = isRes ? colors.accent : colors.typeStay;
  const tagBg = isRes ? colors.accentBg : colors.typeStayBg;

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
            {property.creditsPerDay} créditos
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
    borderRadius: 24,
    overflow: "hidden",
  },
  imageWrap: {
    height: 220,
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  tag: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  tagText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 20,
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
    fontSize: 17,
    letterSpacing: -0.3,
    marginBottom: 3,
  },
  city: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
  },
  price: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
  },
  priceUnit: {
    fontFamily: "DMSans_500Medium",
    fontSize: 11,
    marginTop: 2,
  },
});
