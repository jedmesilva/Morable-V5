import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PLAN, PLAN_OPTIONS } from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing, screenPadding } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";
import { useTopInset } from "@/hooks/useTopInset";

export default function PlanosScreen() {
  const colors = useColors();
  const topPad = useTopInset();

  const [selected, setSelected] = useState(PLAN.name);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[text.eyebrow, { color: colors.mutedForeground }]}>
          Assinatura
        </Text>
        <Text style={[text.pageTitle, styles.title, { color: colors.foreground }]}>
          Escolha o plano ideal
        </Text>
        <Text style={[text.body, styles.subtitle, { color: colors.mutedForeground }]}>
          Créditos mensais para morar onde quiser, sem aluguel tradicional.
        </Text>

        <View style={styles.list}>
          {PLAN_OPTIONS.map((p) => {
            const isCurrent = p.name === PLAN.name;
            const isSelected = selected === p.name;
            const isDark = p.highlight;
            const headlineColor = isDark ? colors.onAccent : colors.foreground;
            const subTextColor = isDark
              ? colors.onAccentSoft
              : colors.mutedForeground;
            const mutedColor = isDark ? colors.onAccentMuted : colors.textMuted;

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
                  <View
                    style={[styles.popularChip, { backgroundColor: colors.surface }]}
                  >
                    <Text style={[text.tag, { color: colors.foreground }]}>
                      Mais escolhido
                    </Text>
                  </View>
                )}

                <View style={styles.cardHeader}>
                  <Text style={[text.planName, { color: headlineColor }]}>
                    {p.name}
                  </Text>
                  {isCurrent && (
                    <View
                      style={[
                        styles.currentChip,
                        {
                          backgroundColor: isDark
                            ? colors.onAccentDivider
                            : colors.accentBg,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          text.tag,
                          { color: isDark ? colors.onAccent : colors.accent },
                        ]}
                      >
                        Atual
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.priceRow}>
                  <Text style={[text.body, { color: mutedColor }]}>R$</Text>
                  <Text style={[text.priceXL, { color: headlineColor }]}>
                    {p.pricePerMonth.toLocaleString("pt-BR")}
                  </Text>
                  <Text style={[text.body, { color: mutedColor }]}>/mês</Text>
                </View>

                <Text style={[text.label, styles.credits, { color: subTextColor }]}>
                  {p.credits.toLocaleString("pt-BR")} créditos / mês
                </Text>

                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor: isDark
                        ? colors.onAccentDivider
                        : colors.border,
                    },
                  ]}
                />

                <View style={styles.features}>
                  {p.features.map((f) => (
                    <View key={f} style={styles.feature}>
                      <Feather
                        name="check"
                        size={14}
                        color={isDark ? colors.onAccent : colors.accent}
                      />
                      <Text
                        style={[
                          text.label,
                          styles.featureText,
                          { color: headlineColor },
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
          <Text style={[text.buttonLg, { color: colors.onAccent }]}>
            {selected === PLAN.name
              ? "Gerenciar plano atual"
              : `Mudar para ${selected}`}
          </Text>
          <Feather name="arrow-right" size={16} color={colors.onAccent} />
        </Pressable>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: {
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.xxxl,
  },
  title: {
    marginTop: spacing.xs,
  },
  subtitle: {
    lineHeight: 21,
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
  list: {
    gap: spacing.md + 2,
  },
  card: {
    borderRadius: radii.xxxl,
    padding: 22,
    position: "relative",
  },
  popularChip: {
    position: "absolute",
    top: -10,
    right: 22,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md + 2,
  },
  currentChip: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing.xs,
  },
  credits: {
    marginTop: 6,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: spacing.lg,
    opacity: 0.4,
  },
  features: {
    gap: spacing.sm + 2,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  featureText: {
    flex: 1,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    borderRadius: radii.lg,
    paddingVertical: spacing.lg,
    marginTop: spacing.xxl,
  },
});
