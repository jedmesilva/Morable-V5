import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PLAN, PROPERTIES, USER } from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing, screenPadding } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";
import { useTopInset } from "@/hooks/useTopInset";

interface MenuItem {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  label: string;
  meta?: string;
}

const MENU_GROUPS: { title: string; items: MenuItem[] }[] = [
  {
    title: "Conta",
    items: [
      { id: "perfil", icon: "user", label: "Dados pessoais" },
      { id: "pagamento", icon: "credit-card", label: "Métodos de pagamento" },
      { id: "documentos", icon: "file-text", label: "Documentos" },
    ],
  },
  {
    title: "Preferências",
    items: [
      { id: "notif", icon: "bell", label: "Notificações", meta: "Ativadas" },
      { id: "tema", icon: "moon", label: "Aparência", meta: "Automático" },
      { id: "idioma", icon: "globe", label: "Idioma", meta: "Português" },
    ],
  },
  {
    title: "Suporte",
    items: [
      { id: "ajuda", icon: "help-circle", label: "Central de ajuda" },
      { id: "fale", icon: "message-circle", label: "Falar com o concierge" },
      { id: "termos", icon: "shield", label: "Termos e privacidade" },
    ],
  },
];

const AVATAR_SIZE = 88;
const MENU_ICON_SIZE = 32;

export default function PerfilScreen() {
  const colors = useColors();
  const topPad = useTopInset();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileHero}>
          <View
            style={[styles.avatarRing, { borderColor: colors.accentBorder }]}
          >
            <Image source={USER.avatar} style={styles.avatar} />
          </View>
          <Text style={[text.greeting, { color: colors.foreground }]}>
            {USER.name}
          </Text>
          <Text style={[text.label, styles.email, { color: colors.mutedForeground }]}>
            {USER.email}
          </Text>
          <View
            style={[
              styles.planChip,
              {
                backgroundColor: colors.accentBg,
                borderColor: colors.accentBorder,
              },
            ]}
          >
            <Feather name="layers" size={12} color={colors.accent} />
            <Text style={[text.captionStrong, { color: colors.accent }]}>
              Plano {PLAN.name}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[text.statNumber, { color: colors.foreground }]}>
              {PROPERTIES.length}
            </Text>
            <Text style={[text.caption, styles.statLabel, { color: colors.mutedForeground }]}>
              Imóveis ativos
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[text.statNumber, { color: colors.foreground }]}>
              {PLAN.balance.toLocaleString("pt-BR")}
            </Text>
            <Text style={[text.caption, styles.statLabel, { color: colors.mutedForeground }]}>
              Créditos disponíveis
            </Text>
          </View>
        </View>

        {MENU_GROUPS.map((group) => (
          <View key={group.title} style={styles.group}>
            <Text style={[text.groupTitle, styles.groupTitle, { color: colors.mutedForeground }]}>
              {group.title}
            </Text>
            <View
              style={[
                styles.groupCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              {group.items.map((item, i) => (
                <Pressable
                  key={item.id}
                  style={({ pressed }) => [
                    styles.menuItem,
                    {
                      borderBottomColor: colors.border,
                      borderBottomWidth:
                        i === group.items.length - 1
                          ? 0
                          : StyleSheet.hairlineWidth,
                      opacity: pressed ? 0.6 : 1,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.menuIcon,
                      { backgroundColor: colors.accentBg },
                    ]}
                  >
                    <Feather
                      name={item.icon}
                      size={16}
                      color={colors.accent}
                    />
                  </View>
                  <Text
                    style={[text.menuLabel, styles.menuLabel, { color: colors.foreground }]}
                  >
                    {item.label}
                  </Text>
                  {item.meta && (
                    <Text style={[text.label, styles.menuMeta, { color: colors.textMuted }]}>
                      {item.meta}
                    </Text>
                  )}
                  <Feather
                    name="chevron-right"
                    size={18}
                    color={colors.textMuted}
                  />
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        <Pressable
          style={({ pressed }) => [
            styles.logout,
            {
              borderColor: colors.destructiveBorder,
              backgroundColor: colors.destructiveBg,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Feather name="log-out" size={16} color={colors.destructiveSoft} />
          <Text style={[text.buttonLg, { color: colors.destructiveSoft }]}>
            Sair da conta
          </Text>
        </Pressable>

        <Text style={[text.caption, styles.version, { color: colors.textMuted }]}>
          Morable · v1.0.0
        </Text>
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
  profileHero: {
    alignItems: "center",
    paddingVertical: spacing.lg,
  },
  avatarRing: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    padding: 3,
    marginBottom: spacing.md,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: AVATAR_SIZE / 2 - 4,
  },
  email: {
    marginTop: spacing.xs,
  },
  planChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm + 2,
    marginTop: 22,
    marginBottom: spacing.sm,
  },
  statCard: {
    flex: 1,
    borderRadius: radii.xl,
    padding: spacing.lg,
  },
  statLabel: {
    marginTop: spacing.xs,
  },
  group: {
    marginTop: 22,
  },
  groupTitle: {
    marginBottom: spacing.sm + 2,
    paddingHorizontal: spacing.xs,
  },
  groupCard: {
    borderRadius: radii.xl,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.md + 2,
    gap: spacing.md,
  },
  menuIcon: {
    width: MENU_ICON_SIZE,
    height: MENU_ICON_SIZE,
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
  },
  menuMeta: {
    marginRight: spacing.xs,
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginTop: spacing.xxl,
    paddingVertical: spacing.md + 2,
    borderRadius: radii.md,
    borderWidth: 1,
  },
  version: {
    textAlign: "center",
    marginTop: spacing.lg + 2,
  },
});
