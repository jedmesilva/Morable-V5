import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PROPERTIES, WISHLIST, type Property } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

type Filter = "todos" | "residencia" | "estadia";

const ALL: Property[] = [...PROPERTIES, ...WISHLIST];

export default function ImoveisScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top + 8;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("todos");

  const filtered = useMemo(() => {
    return ALL.filter((p) => {
      if (filter !== "todos" && p.type !== filter) return false;
      if (query.trim().length === 0) return true;
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad }]}>
        <Text style={[styles.eyebrow, { color: colors.mutedForeground }]}>
          Catálogo
        </Text>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Encontre seu próximo lar
        </Text>

        <View
          style={[
            styles.search,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="search" size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por cidade ou imóvel"
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.foreground }]}
          />
        </View>

        <View style={styles.filters}>
          {(
            [
              { id: "todos", label: "Todos" },
              { id: "residencia", label: "Residência" },
              { id: "estadia", label: "Estadia" },
            ] as { id: Filter; label: string }[]
          ).map((f) => {
            const active = filter === f.id;
            return (
              <Pressable
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={({ pressed }) => [
                  styles.filterPill,
                  {
                    backgroundColor: active ? colors.accent : "transparent",
                    borderColor: active ? colors.accent : colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    {
                      color: active ? "#fff" : colors.foreground,
                    },
                  ]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="search" size={32} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Nenhum imóvel encontrado
            </Text>
          </View>
        }
        renderItem={({ item }) => <ListRow property={item} />}
      />
    </View>
  );
}

function ListRow({ property }: { property: Property }) {
  const colors = useColors();
  const isRes = property.type === "residencia";
  const tagBg = isRes ? colors.destructive : "#ffffff";
  const tagColor = isRes ? "#ffffff" : colors.foreground;

  return (
    <Pressable
      style={({ pressed }) => [
        rowStyles.card,
        {
          backgroundColor: colors.surface,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <View style={rowStyles.imageWrap}>
        <Image source={property.img} style={rowStyles.image} />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.35)"]}
          locations={[0.5, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>
      <View style={rowStyles.body}>
        <View style={[rowStyles.tag, { backgroundColor: tagBg }]}>
          <Feather
            name={isRes ? "home" : "map-pin"}
            size={10}
            color={tagColor}
          />
          <Text style={[rowStyles.tagText, { color: tagColor }]}>
            {isRes ? "Residência" : "Estadia"}
          </Text>
        </View>
        <Text style={[rowStyles.title, { color: colors.foreground }]}>
          {property.name}
        </Text>
        <Text style={[rowStyles.city, { color: colors.textMuted }]}>
          {property.city}
        </Text>
        <View style={rowStyles.priceRow}>
          <Text style={[rowStyles.price, { color: colors.accent }]}>
            {property.creditsPerDay} cr
          </Text>
          <Text style={[rowStyles.priceUnit, { color: colors.textMuted }]}>
            por dia
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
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
    marginBottom: 18,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 14,
    padding: 0,
  },
  filters: {
    flexDirection: "row",
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
    borderWidth: 1,
  },
  filterText: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 32,
    gap: 14,
  },
  empty: {
    alignItems: "center",
    gap: 10,
    paddingVertical: 60,
  },
  emptyText: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 14,
  },
});

const rowStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 20,
    overflow: "hidden",
    height: 124,
  },
  imageWrap: {
    width: 124,
    height: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  body: {
    flex: 1,
    padding: 14,
    justifyContent: "center",
    gap: 4,
  },
  tag: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    marginBottom: 4,
  },
  tagText: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 10,
  },
  title: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 16,
    letterSpacing: -0.3,
  },
  city: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
    marginTop: 4,
  },
  price: {
    fontFamily: "PlusJakartaSans_700Bold",
    fontSize: 14,
  },
  priceUnit: {
    fontFamily: "PlusJakartaSans_500Medium",
    fontSize: 11,
  },
});
