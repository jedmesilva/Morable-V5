import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PLAN, PROPERTIES, USER } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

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

export default function PerfilScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top + 8;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileHero}>
          <View
            style={[
              styles.avatarRing,
              { borderColor: colors.accentBorder },
            ]}
          >
            <Image source={USER.avatar} style={styles.avatar} />
          </View>
          <Text style={[styles.name, { color: colors.foreground }]}>
            {USER.name}
          </Text>
          <Text style={[styles.email, { color: colors.mutedForeground }]}>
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
            <Text style={[styles.planChipText, { color: colors.accent }]}>
              Plano {PLAN.name}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statNumber, { color: colors.foreground }]}>
              {PROPERTIES.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
              Imóveis ativos
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statNumber, { color: colors.foreground }]}>
              {PLAN.balance.toLocaleString("pt-BR")}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
              Créditos disponíveis
            </Text>
          </View>
        </View>

        {MENU_GROUPS.map((group) => (
          <View key={group.title} style={styles.group}>
            <Text style={[styles.groupTitle, { color: colors.mutedForeground }]}>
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
                    style={[styles.menuLabel, { color: colors.foreground }]}
                  >
                    {item.label}
                  </Text>
                  {item.meta && (
                    <Text
                      style={[
                        styles.menuMeta,
                        { color: colors.textMuted },
                      ]}
                    >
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
          <Text
            style={[styles.logoutText, { color: colors.destructiveSoft }]}
          >
            Sair da conta
          </Text>
        </Pressable>

        <Text style={[styles.version, { color: colors.textMuted }]}>
          Morable · v1.0.0
        </Text>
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
  profileHero: {
    alignItems: "center",
    paddingVertical: 16,
  },
  avatarRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    padding: 3,
    marginBottom: 12,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
  },
  name: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 22,
    letterSpacing: -0.4,
  },
  email: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    marginTop: 4,
  },
  planChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
    borderWidth: 1,
  },
  planChipText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    padding: 16,
  },
  statNumber: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 24,
    letterSpacing: -0.6,
  },
  statLabel: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
    marginTop: 4,
  },
  group: {
    marginTop: 22,
  },
  groupTitle: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  groupCard: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  menuIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 14,
  },
  menuMeta: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 13,
    marginRight: 4,
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  logoutText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 14,
  },
  version: {
    textAlign: "center",
    marginTop: 18,
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
  },
});
