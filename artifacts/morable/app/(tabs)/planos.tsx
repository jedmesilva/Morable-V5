import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PLAN, PLAN_OPTIONS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function PlanosScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top + 8;

  const [selected, setSelected] = useState(PLAN.name);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.eyebrow, { color: colors.mutedForeground }]}>
          Assinatura
        </Text>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Escolha o plano ideal
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Créditos mensais para morar onde quiser, sem aluguel tradicional.
        </Text>

        <View style={styles.list}>
          {PLAN_OPTIONS.map((p) => {
            const isCurrent = p.name === PLAN.name;
            const isSelected = selected === p.name;
            const isDark = p.highlight;

            return (
              <Pressable
                key={p.name}
                onPress={() => setSelected(p.name)}
                style={({ pressed }) => [
                  styles.card,
                  {
                    backgroundColor: isDark ? colors.accent : colors.surface,
                    borderColor: isSelected
                      ? isDark
                        ? colors.accent
                        : colors.foreground
                      : colors.border,
                    borderWidth: isSelected ? 2 : 1,
                    opacity: pressed ? 0.95 : 1,
                  },
                ]}
              >
                {p.highlight && (
                  <View style={styles.popularChip}>
                    <Text style={styles.popularText}>Mais escolhido</Text>
                  </View>
                )}

                <View style={styles.cardHeader}>
                  <Text
                    style={[
                      styles.planName,
                      { color: isDark ? "#fff" : colors.foreground },
                    ]}
                  >
                    {p.name}
                  </Text>
                  {isCurrent && (
                    <View
                      style={[
                        styles.currentChip,
                        {
                          backgroundColor: isDark
                            ? "rgba(255,255,255,0.15)"
                            : colors.accentBg,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.currentChipText,
                          { color: isDark ? "#fff" : colors.accent },
                        ]}
                      >
                        Atual
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.priceRow}>
                  <Text
                    style={[
                      styles.priceCurrency,
                      {
                        color: isDark
                          ? "rgba(255,255,255,0.7)"
                          : colors.textMuted,
                      },
                    ]}
                  >
                    R$
                  </Text>
                  <Text
                    style={[
                      styles.price,
                      { color: isDark ? "#fff" : colors.foreground },
                    ]}
                  >
                    {p.pricePerMonth.toLocaleString("pt-BR")}
                  </Text>
                  <Text
                    style={[
                      styles.priceCadence,
                      {
                        color: isDark
                          ? "rgba(255,255,255,0.7)"
                          : colors.textMuted,
                      },
                    ]}
                  >
                    /mês
                  </Text>
                </View>

                <Text
                  style={[
                    styles.credits,
                    {
                      color: isDark
                        ? "rgba(255,255,255,0.85)"
                        : colors.mutedForeground,
                    },
                  ]}
                >
                  {p.credits.toLocaleString("pt-BR")} créditos / mês
                </Text>

                <View style={styles.divider} />

                <View style={styles.features}>
                  {p.features.map((f) => (
                    <View key={f} style={styles.feature}>
                      <Feather
                        name="check"
                        size={14}
                        color={isDark ? "#fff" : colors.accent}
                      />
                      <Text
                        style={[
                          styles.featureText,
                          {
                            color: isDark
                              ? "rgba(255,255,255,0.9)"
                              : colors.foreground,
                          },
                        ]}
                      >
                        {f}
                      </Text>
                    </View>
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.cta,
            {
              backgroundColor: colors.accent,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Text style={styles.ctaText}>
            {selected === PLAN.name
              ? "Gerenciar plano atual"
              : `Mudar para ${selected}`}
          </Text>
          <Feather name="arrow-right" size={16} color="#fff" />
        </Pressable>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  eyebrow: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  title: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 28,
    letterSpacing: -0.6,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 24,
  },
  list: {
    gap: 14,
  },
  card: {
    borderRadius: 24,
    padding: 22,
    position: "relative",
  },
  popularChip: {
    position: "absolute",
    top: -10,
    right: 22,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
  },
  popularText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 11,
    color: "#1a1a18",
    letterSpacing: 0.3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  planName: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 20,
    letterSpacing: -0.4,
  },
  currentChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },
  currentChipText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 11,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  priceCurrency: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 14,
  },
  price: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 38,
    letterSpacing: -1.2,
  },
  priceCadence: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 14,
  },
  credits: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    marginTop: 6,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginVertical: 16,
    opacity: 0.4,
  },
  features: {
    gap: 10,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  featureText: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    flex: 1,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 24,
  },
  ctaText: {
    color: "#fff",
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 14,
  },
});
