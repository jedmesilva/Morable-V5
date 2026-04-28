import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { PROPERTIES, WISHLIST, type Property } from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing, screenPadding } from "@/constants/spacing";
import { text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";
import { useTopInset } from "@/hooks/useTopInset";

type Filter = "todos" | "residencia" | "estadia";

const ALL: Property[] = [...PROPERTIES, ...WISHLIST];
const ROW_HEIGHT = 124;

export default function ImoveisScreen() {
  const colors = useColors();
  const topPad = useTopInset();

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
        <Text style={[text.eyebrow, { color: colors.mutedForeground }]}>
          Catálogo
        </Text>
        <Text style={[text.pageTitle, styles.title, { color: colors.foreground }]}>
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
            style={[text.body, styles.searchInput, { color: colors.foreground }]}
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
                    text.labelSemi,
                    { color: active ? colors.onAccent : colors.foreground },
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
            <Text style={[text.body, { color: colors.mutedForeground }]}>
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
  const tagBg = isRes ? colors.foreground : colors.surface;
  const tagColor = isRes ? colors.onAccent : colors.foreground;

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
          colors={colors.imageOverlaySoft}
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
          <Text style={[text.tagSm, { color: tagColor }]}>
            {isRes ? "Residência" : "Estadia"}
          </Text>
        </View>
        <Text style={[text.rowTitle, { color: colors.foreground }]}>
          {property.name}
        </Text>
        <Text style={[text.caption, { color: colors.textMuted }]}>
          {property.city}
        </Text>
        <View style={rowStyles.priceRow}>
          <Text style={[text.bodyStrong, { color: colors.accent }]}>
            {property.creditsPerDay} cr
          </Text>
          <Text style={[text.micro, { color: colors.textMuted }]}>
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
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.lg,
  },
  title: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg + 2,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 2,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.md,
    marginBottom: spacing.md + 2,
  },
  searchInput: {
    flex: 1,
    padding: 0,
  },
  filters: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  filterPill: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  list: {
    paddingHorizontal: screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
    gap: spacing.md + 2,
  },
  empty: {
    alignItems: "center",
    gap: spacing.sm + 2,
    paddingVertical: 60,
  },
});

const rowStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: radii.xxl,
    overflow: "hidden",
    height: ROW_HEIGHT,
  },
  imageWrap: {
    width: ROW_HEIGHT,
    height: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  body: {
    flex: 1,
    padding: spacing.md + 2,
    justifyContent: "center",
    gap: spacing.xs,
  },
  tag: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radii.pill,
    marginBottom: spacing.xs,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
    marginTop: spacing.xs,
  },
});
