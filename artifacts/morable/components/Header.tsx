import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { radii } from "@/constants/radii";
import { spacing } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { USER } from "@/constants/data";
import { useColors } from "@/hooks/useColors";
import { useTopInset } from "@/hooks/useTopInset";

export function Header() {
  const colors = useColors();
  const topPad = useTopInset();

  return (
    <View style={[styles.row, { paddingTop: topPad }]}>
      <View style={[styles.avatarRing, { borderColor: colors.accentBorder }]}>
        <Image source={USER.avatar} style={styles.avatar} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[text.label, { color: colors.mutedForeground }]}>
          Olá,
        </Text>
        <Text style={[text.greeting, { color: colors.foreground }]}>
          {USER.name}!
        </Text>
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.bell,
          { opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <Feather name="bell" size={22} color={colors.accent} />
        <View
          style={[
            styles.dot,
            {
              backgroundColor: colors.destructive,
              borderColor: colors.background,
            },
          ]}
        />
      </Pressable>
    </View>
  );
}

const AVATAR_SIZE = 56;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md + 2,
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  avatarRing: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    padding: 2,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: AVATAR_SIZE / 2 - 4,
  },
  bell: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dot: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    width: 9,
    height: 9,
    borderRadius: radii.pill,
    borderWidth: 2,
  },
});
