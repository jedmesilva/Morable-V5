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
  const accentBorder = isLow
    ? colors.destructiveBorder
    : colors.accentBorder;
  const barGradient: readonly [string, string] = isLow
    ? ["#d63a1a", "#e05a30"]
    : ["#2a2a28", "#5a5a55"];

  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, { color: colors.mutedForeground }]}>
          Saldo de créditos
        </Text>
        <View style={styles.headerRight}>
          <View
            style={[
              styles.planChip,
              { backgroundColor: accentBg, borderColor: accentBorder },
            ]}
          >
            <Text style={[styles.planChipText, { color: colors.accent }]}>
              {PLAN.name}
            </Text>
          </View>
          <Pressable
            onPress={() => setVisible((v) => !v)}
            hitSlop={8}
            style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: 4 })}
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
        {visible ? (
          <Text style={[styles.balance, { color: accentColor }]}>
            {formatNumber(PLAN.balance)}
            <Text style={[styles.balanceUnit, { color: colors.textMuted }]}>
              {"  "}cr
            </Text>
          </Text>
        ) : (
          <Text style={[styles.balance, { color: accentColor }]}>
            ••••
            <Text style={[styles.balanceUnit, { color: colors.textMuted }]}>
              {"  "}cr
            </Text>
          </Text>
        )}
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
          <Text style={[styles.metaStrong, { color: accentColor }]}>
            {visible ? `~${daysLeft} dias` : "~•• dias"}
          </Text>
          <Text style={[styles.metaSoft, { color: colors.textMuted }]}>
            {" · "}
            {totalPerDay} cr/dia
          </Text>
        </View>
        <Text style={[styles.metaSoft, { color: colors.textMuted }]}>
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
            <Text style={[styles.lowTitle, { color: colors.destructiveSoft }]}>
              Saldo baixo
            </Text>
          </View>
          <Text style={[styles.lowText, { color: colors.mutedForeground }]}>
            Seu saldo cobre apenas{" "}
            <Text style={{ color: colors.foreground, fontFamily: "PlusJakartaSans_700Bold" }}>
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
              <Text style={styles.lowBtnPrimaryText}>Adicionar créditos</Text>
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
              <Text
                style={[
                  styles.lowBtnGhostText,
                  { color: colors.destructiveSoft },
                ]}
              >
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
          <Feather name="plus" size={15} color="#fff" />
          <Text style={styles.btnPrimaryText}>Adicionar créditos</Text>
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
          <Text style={[styles.btnGhostText, { color: colors.foreground }]}>
            Meu plano
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  planChip: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 99,
    borderWidth: 1,
  },
  planChipText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 11,
  },
  balanceRow: {
    marginBottom: 14,
  },
  balance: {
    fontFamily: "PlusJakartaSans_800ExtraBold",
    fontSize: 56,
    letterSpacing: -2,
    lineHeight: 60,
  },
  balanceUnit: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 18,
    letterSpacing: -0.2,
  },
  barTrack: {
    height: 6,
    borderRadius: 99,
    overflow: "hidden",
    marginBottom: 8,
  },
  barFill: {
    height: "100%",
    borderRadius: 99,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metaLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaStrong: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 13,
  },
  metaSoft: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
  },
  lowBanner: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  lowHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  lowTitle: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 13,
  },
  lowText: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },
  lowActions: {
    flexDirection: "row",
    gap: 8,
  },
  lowBtnPrimary: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  lowBtnPrimaryText: {
    color: "#fff",
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 13,
  },
  lowBtnGhost: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
  },
  lowBtnGhostText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 13,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  btnPrimary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 14,
    paddingVertical: 13,
  },
  btnPrimaryText: {
    color: "#fff",
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 13,
  },
  btnGhost: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 14,
    paddingVertical: 13,
    borderWidth: 1,
  },
  btnGhostText: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 13,
  },
});
