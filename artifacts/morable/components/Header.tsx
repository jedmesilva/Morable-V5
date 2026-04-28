import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { USER } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export function Header() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top + 8;

  return (
    <View style={[styles.row, { paddingTop: topPad }]}>
      <View style={[styles.avatarRing, { borderColor: colors.accentBorder }]}>
        <Image source={USER.avatar} style={styles.avatar} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
          Olá,
        </Text>
        <Text style={[styles.name, { color: colors.foreground }]}>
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

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  avatarRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    padding: 2,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  greeting: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
  },
  name: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 22,
    letterSpacing: -0.4,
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
    top: 8,
    right: 8,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 2,
  },
});
