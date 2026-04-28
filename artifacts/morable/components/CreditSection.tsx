import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PLAN, PROPERTIES } from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing, screenPadding } from "@/constants/spacing";
import { fontFamily, text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";

function formatNumber(n: number) {
  return n.toLocaleString("pt-BR");
}

export function CreditSection() {
  const colors = useColors();
  const [visible, setVisible] = useState(true);

  const totalPerDay = PROPERTIES.reduce((s, p) => s + p.creditsPerDay, 0);
  const daysLeft = Math.floor(PLAN.balance / Math.max(totalPerDay, 1));
  const isLow = daysLeft < 7;
  const pct = Math.min((PLAN.balance / PLAN.rechargePerMonth) * 100, 100);

  const accentColor = isLow ? colors.destructiveSoft : colors.accent;
  const accentBg = isLow ? colors.destructiveBg : colors.accentBg;
  const accentBorder = isLow ? colors.destructiveBorder : colors.accentBorder;
  const barGradient = isLow ? colors.barFillAlert : colors.barFillStrong;

  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        <Text style={[text.label, { color: colors.mutedForeground }]}>
          Saldo de créditos
        </Text>
        <View style={styles.headerRight}>
          <View
            style={[
              styles.planChip,
              { backgroundColor: accentBg, borderColor: accentBorder },
            ]}
          >
            <Text style={[text.tag, { color: colors.accent }]}>
              {PLAN.name}
            </Text>
          </View>
          <Pressable
            onPress={() => setVisible((v) => !v)}
            hitSlop={spacing.sm}
            style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: spacing.xs })}
          >
            <Feather
              name={visible ? "eye" : "eye-off"}
              size={16}
              color={colors.textMuted}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.balanceRow}>
        <Text style={[text.display, { color: accentColor }]}>
          {visible ? formatNumber(PLAN.balance) : "••••"}
          <Text style={[text.balanceUnit, { color: colors.textMuted }]}>
            {"  "}cr
          </Text>
        </Text>
      </View>

      <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
        <LinearGradient
          colors={barGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.barFill, { width: `${Math.max(pct, 2)}%` }]}
        />
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaLeft}>
          <Feather name="clock" size={12} color={accentColor} />
          <Text style={[text.labelStrong, { color: accentColor }]}>
            {visible ? `~${daysLeft} dias` : "~•• dias"}
          </Text>
          <Text style={[text.caption, { color: colors.textMuted }]}>
            {" · "}
            {totalPerDay} cr/dia
          </Text>
        </View>
        <Text style={[text.caption, { color: colors.textMuted }]}>
          Renova {PLAN.renewalDate}
        </Text>
      </View>

      {isLow && (
        <View
          style={[
            styles.lowBanner,
            {
              backgroundColor: colors.destructiveBg,
              borderColor: colors.destructiveBorder,
            },
          ]}
        >
          <View style={styles.lowHeader}>
            <Feather
              name="alert-triangle"
              size={14}
              color={colors.destructiveSoft}
            />
            <Text style={[text.labelStrong, { color: colors.destructiveSoft }]}>
              Saldo baixo
            </Text>
          </View>
          <Text style={[text.helper, styles.lowText, { color: colors.mutedForeground }]}>
            Seu saldo cobre apenas{" "}
            <Text style={{ color: colors.foreground, fontFamily: fontFamily.bold }}>
              {daysLeft} dias
            </Text>{" "}
            de uso.
          </Text>
          <View style={styles.lowActions}>
            <Pressable
              style={({ pressed }) => [
                styles.lowBtnPrimary,
                {
                  backgroundColor: colors.destructive,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[text.labelStrong, { color: colors.onAccent }]}>
                Adicionar créditos
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.lowBtnGhost,
                {
                  backgroundColor: colors.destructiveBg,
                  borderColor: colors.destructiveBorder,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[text.labelStrong, { color: colors.destructiveSoft }]}>
                Ver opções
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.btnPrimary,
            {
              backgroundColor: colors.accent,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Feather name="plus" size={15} color={colors.onAccent} />
          <Text style={[text.labelStrong, { color: colors.onAccent }]}>
            Adicionar créditos
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.btnGhost,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Feather name="layers" size={15} color={colors.foreground} />
          <Text style={[text.labelSemi, { color: colors.foreground }]}>
            Meu plano
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: screenPadding,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  planChip: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  balanceRow: {
    marginBottom: spacing.md + 2,
  },
  barTrack: {
    height: 6,
    borderRadius: radii.pill,
    overflow: "hidden",
    marginBottom: spacing.sm,
  },
  barFill: {
    height: "100%",
    borderRadius: radii.pill,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  metaLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  lowBanner: {
    borderRadius: radii.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
    marginBottom: spacing.lg,
  },
  lowHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: 6,
  },
  lowText: {
    marginBottom: spacing.md,
  },
  lowActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  lowBtnPrimary: {
    flex: 1,
    borderRadius: radii.sm,
    paddingVertical: spacing.sm + 2,
    alignItems: "center",
  },
  lowBtnGhost: {
    flex: 1,
    borderRadius: radii.sm,
    paddingVertical: spacing.sm + 2,
    alignItems: "center",
    borderWidth: 1,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm + 2,
  },
  btnPrimary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: radii.md,
    paddingVertical: 13,
  },
  btnGhost: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: radii.md,
    paddingVertical: 13,
    borderWidth: 1,
  },
});
