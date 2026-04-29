import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import {
  AVAILABLE_PLANS,
  PLAN,
  PROPERTIES,
  type PlanV5,
} from "@/constants/data";
import { radii } from "@/constants/radii";
import { spacing } from "@/constants/spacing";
import { fontFamily, text } from "@/constants/typography";
import { useColors } from "@/hooks/useColors";
import { useTopInset } from "@/hooks/useTopInset";

const PEEK = 28;
const GAP = 12;
const SCREEN_HORIZONTAL_PADDING = 20;
const MAX_WIDTH = 420;

const INVERSE_SOFT = "rgba(255,255,255,0.6)";
const INVERSE_MUTED = "rgba(255,255,255,0.5)";
const INVERSE_BADGE_BG = "rgba(255,255,255,0.18)";
const INVERSE_BADGE_TEXT = "rgba(255,255,255,0.85)";
const INVERSE_CTA_BG = "rgba(255,255,255,0.15)";
const INVERSE_CTA_TEXT = "rgba(255,255,255,0.9)";
const LIGHT_BADGE_BG = "rgba(26,26,24,0.08)";
const NEUTRAL_CARD_BG = "rgba(26,26,24,0.04)";

type FeatherName = keyof typeof Feather.glyphMap;

interface Benefit {
  icon: FeatherName;
  label: string;
}

const BENEFITS: Benefit[] = [
  { icon: "repeat", label: "Mude de imóvel sem assinar novo contrato" },
  { icon: "home", label: "Viaje sem pagar duas moradias ao mesmo tempo" },
  { icon: "shield", label: "Ajuste seu plano quando a vida mudar" },
  { icon: "credit-card", label: "Seus créditos vão onde você vai" },
];

export default function PlanosScreen() {
  const colors = useColors();
  const router = useRouter();
  const topInset = useTopInset();
  const { width: winWidth } = useWindowDimensions();

  const [hasProperties, setHasProperties] = useState(true);
  const currentIdx = Math.max(
    AVAILABLE_PLANS.findIndex((p) => p.name === PLAN.name),
    0,
  );
  const [activeIdx, setActiveIdx] = useState(currentIdx);

  const containerWidth = Math.min(winWidth, MAX_WIDTH);
  const sidePad = PEEK + GAP;
  const cardWidth = Math.max(containerWidth - sidePad * 2, 200);
  const snapInterval = cardWidth + GAP;

  const properties = hasProperties ? PROPERTIES : [];
  const totalPerDay = properties.reduce((s, p) => s + p.creditsPerDay, 0);
  const totalPerMonth = totalPerDay * 30;

  const listRef = useRef<FlatList<PlanV5>>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      listRef.current?.scrollToOffset({
        offset: currentIdx * snapInterval,
        animated: false,
      });
    }, 60);
    return () => clearTimeout(t);
  }, [currentIdx, snapInterval]);

  const handleMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offset = e.nativeEvent.contentOffset.x;
      const idx = Math.round(offset / snapInterval);
      const clamped = Math.max(0, Math.min(idx, AVAILABLE_PLANS.length - 1));
      setActiveIdx(clamped);
    },
    [snapInterval],
  );

  const activePlan = AVAILABLE_PLANS[activeIdx];
  const isCurrent = activePlan.name === PLAN.name;
  const isUp = !isCurrent && activeIdx > currentIdx;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: topInset }]}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={spacing.md}
            style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
          >
            <Feather name="arrow-left" size={20} color={colors.foreground} />
          </Pressable>
          <Text
            style={[
              styles.headerLabel,
              { color: colors.textMuted, fontFamily: fontFamily.semibold },
            ]}
          >
            Planos
          </Text>
          <View style={styles.headerToggle}>
            <Text
              style={[
                styles.toggleLabel,
                { color: colors.textMuted, fontFamily: fontFamily.medium },
              ]}
            >
              {hasProperties ? "Com imóveis" : "Sem imóveis"}
            </Text>
            <Pressable
              onPress={() => setHasProperties((p) => !p)}
              style={[
                styles.toggleTrack,
                {
                  backgroundColor: hasProperties ? colors.accent : colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.toggleThumb,
                  {
                    backgroundColor: colors.surface,
                    left: hasProperties ? 19 : 3,
                  },
                ]}
              />
            </Pressable>
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text
            style={[
              styles.title,
              { color: colors.foreground, fontFamily: fontFamily.extrabold },
            ]}
          >
            Escolha um plano
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: colors.mutedForeground, fontFamily: fontFamily.regular },
            ]}
          >
            Escolha o plano que cobre o uso dos seus imóveis Morable.
          </Text>
        </View>

        {/* Property context */}
        <View style={styles.contextWrap}>
          {hasProperties ? (
            <View
              style={[styles.contextCard, { backgroundColor: colors.surface }]}
            >
              <View
                style={[
                  styles.contextHeader,
                  { borderBottomColor: colors.border },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.contextEyebrow,
                      {
                        color: colors.textMuted,
                        fontFamily: fontFamily.medium,
                      },
                    ]}
                  >
                    {properties.length}{" "}
                    {properties.length > 1 ? "imóveis ativos" : "imóvel ativo"}
                  </Text>
                  <View style={styles.contextTotalRow}>
                    <Text
                      style={[
                        styles.contextTotal,
                        {
                          color: colors.foreground,
                          fontFamily: fontFamily.bold,
                        },
                      ]}
                    >
                      {totalPerMonth.toLocaleString("pt-BR")}
                    </Text>
                    <Text
                      style={[text.caption, { color: colors.textMuted }]}
                    >
                      {" "}cr/mês
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.contextBadge,
                    {
                      backgroundColor: colors.accentBg,
                      borderColor: colors.accentBorder,
                    },
                  ]}
                >
                  <Text style={[text.tag, { color: colors.accent }]}>
                    Plano atual: {PLAN.name}
                  </Text>
                </View>
              </View>
              {properties.map((p, i) => (
                <View
                  key={p.id}
                  style={[
                    styles.contextRow,
                    {
                      borderBottomColor: colors.border,
                      borderBottomWidth:
                        i < properties.length - 1
                          ? StyleSheet.hairlineWidth
                          : 0,
                    },
                  ]}
                >
                  <View style={styles.contextRowLeft}>
                    <View
                      style={[
                        styles.contextRowIcon,
                        { backgroundColor: colors.accentBg },
                      ]}
                    >
                      <Feather name="home" size={15} color={colors.accent} />
                    </View>
                    <Text style={[text.label, { color: colors.foreground }]}>
                      {p.name}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.contextRowMeta,
                      {
                        color: colors.mutedForeground,
                        fontFamily: fontFamily.semibold,
                      },
                    ]}
                  >
                    {p.creditsPerDay} cr/dia
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface }]}>
              <View
                style={[styles.emptyIcon, { backgroundColor: colors.accentBg }]}
              >
                <Feather name="home" size={22} color={colors.accent} />
              </View>
              <View style={styles.emptyTextWrap}>
                <Text
                  style={[
                    styles.emptyTitle,
                    {
                      color: colors.foreground,
                      fontFamily: fontFamily.bold,
                    },
                  ]}
                >
                  Encontre seu primeiro imóvel
                </Text>
                <Text
                  style={[
                    styles.emptyHelp,
                    {
                      color: colors.mutedForeground,
                      fontFamily: fontFamily.regular,
                    },
                  ]}
                >
                  Escolha onde quer morar e descubra qual plano é ideal para
                  você.
                </Text>
              </View>
              <Pressable
                style={({ pressed }) => [
                  styles.emptyButton,
                  {
                    backgroundColor: colors.accent,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.emptyButtonText,
                    { color: colors.onAccent, fontFamily: fontFamily.bold },
                  ]}
                >
                  Explorar imóveis
                </Text>
                <Feather
                  name="chevron-right"
                  size={14}
                  color={colors.onAccent}
                />
              </Pressable>
            </View>
          )}
        </View>

        {/* Carousel */}
        <FlatList
          ref={listRef}
          horizontal
          data={AVAILABLE_PLANS}
          keyExtractor={(p) => p.name}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={snapInterval}
          snapToAlignment="start"
          contentContainerStyle={{
            paddingHorizontal: sidePad,
            paddingVertical: 4,
          }}
          ItemSeparatorComponent={() => <View style={{ width: GAP }} />}
          onMomentumScrollEnd={handleMomentumEnd}
          getItemLayout={(_, index) => ({
            length: snapInterval,
            offset: snapInterval * index,
            index,
          })}
          renderItem={({ item, index }) => (
            <PlanCardV5
              plan={item}
              isCurrent={item.name === PLAN.name}
              isUp={index > currentIdx}
              cardWidth={cardWidth}
            />
          )}
        />

        {/* Dots */}
        <View style={styles.dots}>
          {AVAILABLE_PLANS.map((p, i) => {
            const isActive = i === activeIdx;
            const isCur = p.name === PLAN.name;
            return (
              <View
                key={p.name}
                style={[
                  styles.dot,
                  {
                    width: isActive ? 20 : 5,
                    backgroundColor: isActive
                      ? colors.accent
                      : isCur
                        ? colors.textMuted
                        : colors.border,
                  },
                ]}
              />
            );
          })}
        </View>

        {/* Benefits */}
        <View style={styles.benefits}>
          <Text
            style={[
              styles.benefitsEyebrow,
              { color: colors.textMuted, fontFamily: fontFamily.bold },
            ]}
          >
            Todos os planos incluem
          </Text>
          <Text
            style={[
              styles.benefitsLead,
              { color: colors.textMuted, fontFamily: fontFamily.medium },
            ]}
          >
            A liberdade é a mesma em qualquer plano. O que muda é o quanto você
            pode fazer com ela.
          </Text>
          <View style={styles.benefitList}>
            {BENEFITS.map((b) => (
              <View
                key={b.label}
                style={[
                  styles.benefitRow,
                  { backgroundColor: colors.surface },
                ]}
              >
                <View
                  style={[
                    styles.benefitIcon,
                    { backgroundColor: colors.accentBg },
                  ]}
                >
                  <Feather name={b.icon} size={17} color={colors.accent} />
                </View>
                <Text
                  style={[
                    styles.benefitLabel,
                    { color: colors.foreground, fontFamily: fontFamily.medium },
                  ]}
                >
                  {b.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>

      <PlanFooter plan={activePlan} isCurrent={isCurrent} isUp={isUp} />
    </View>
  );
}

interface PlanCardProps {
  plan: PlanV5;
  isCurrent: boolean;
  isUp: boolean;
  cardWidth: number;
}

function PlanCardV5({ plan, isCurrent, isUp, cardWidth }: PlanCardProps) {
  const colors = useColors();
  const isCustom = plan.name === "Personalizado";
  const isInverse = isCustom || (isUp && !isCurrent);

  const cardBg = isCustom
    ? colors.accent
    : isCurrent
      ? colors.accentBg
      : isUp
        ? colors.accent
        : NEUTRAL_CARD_BG;

  const fgMain = isInverse
    ? colors.onAccent
    : isCurrent
      ? colors.accent
      : colors.mutedForeground;
  const subText = isInverse ? INVERSE_SOFT : colors.mutedForeground;
  const mutedText = isInverse ? INVERSE_MUTED : colors.textMuted;

  let badgeLabel = "DOWNGRADE";
  if (isCustom) badgeLabel = "SOB MEDIDA";
  else if (isCurrent) badgeLabel = "ATUAL";
  else if (isUp) badgeLabel = "UPGRADE";

  const badgeBg = isInverse ? INVERSE_BADGE_BG : LIGHT_BADGE_BG;
  const badgeColor = isInverse ? INVERSE_BADGE_TEXT : colors.mutedForeground;

  return (
    <View
      style={[
        cardStyles.card,
        {
          width: cardWidth,
          backgroundColor: cardBg,
          borderWidth: isCurrent ? 2 : 0,
          borderColor: isCurrent ? colors.accent : "transparent",
        },
      ]}
    >
      <View style={cardStyles.topRow}>
        <Text
          style={[
            cardStyles.name,
            { color: fgMain, fontFamily: fontFamily.extrabold },
          ]}
        >
          {plan.name}
        </Text>
        <View style={[cardStyles.badge, { backgroundColor: badgeBg }]}>
          <Text
            style={[
              cardStyles.badgeText,
              { color: badgeColor, fontFamily: fontFamily.extrabold },
            ]}
          >
            {badgeLabel}
          </Text>
        </View>
      </View>

      <Text
        numberOfLines={3}
        style={[
          cardStyles.ideal,
          { color: subText, fontFamily: fontFamily.regular },
        ]}
      >
        {plan.ideal}
      </Text>

      {isCustom ? (
        <View style={[cardStyles.customCta, { backgroundColor: INVERSE_CTA_BG }]}>
          <Feather name="plus" size={13} color={INVERSE_CTA_TEXT} />
          <Text
            style={[
              cardStyles.customCtaText,
              { color: INVERSE_CTA_TEXT, fontFamily: fontFamily.bold },
            ]}
          >
            Falar com consultor
          </Text>
        </View>
      ) : (
        <View style={cardStyles.priceRow}>
          <View>
            <Text
              style={[
                cardStyles.eyebrow,
                { color: mutedText, fontFamily: fontFamily.semibold },
              ]}
            >
              cr/mês
            </Text>
            <Text
              style={[
                cardStyles.priceBig,
                { color: fgMain, fontFamily: fontFamily.extrabold },
              ]}
            >
              {plan.credits!.toLocaleString("pt-BR")}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text
              style={[
                cardStyles.eyebrow,
                { color: mutedText, fontFamily: fontFamily.semibold },
              ]}
            >
              por mês
            </Text>
            <Text
              style={[
                cardStyles.price,
                { color: fgMain, fontFamily: fontFamily.extrabold },
              ]}
            >
              {plan.priceLabel}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

interface PlanFooterProps {
  plan: PlanV5;
  isCurrent: boolean;
  isUp: boolean;
}

function PlanFooter({ plan, isCurrent, isUp }: PlanFooterProps) {
  const colors = useColors();
  const isCustom = plan.name === "Personalizado";

  let bg: string;
  let color: string;
  let label: string;
  let iconName: FeatherName;

  if (isCurrent) {
    bg = colors.surface;
    color = colors.accent;
    label = "Este é seu plano atual";
    iconName = "check";
  } else if (isCustom) {
    bg = colors.accentBg;
    color = colors.accent;
    label = "Solicitar plano personalizado";
    iconName = "plus";
  } else if (isUp) {
    bg = colors.accent;
    color = colors.onAccent;
    label = `Fazer upgrade para ${plan.name}`;
    iconName = "arrow-up";
  } else {
    bg = colors.accentBg;
    color = colors.accent;
    label = `Fazer downgrade para ${plan.name}`;
    iconName = "arrow-down";
  }

  return (
    <View
      style={[
        footerStyles.wrap,
        {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
      ]}
    >
      <Pressable
        disabled={isCurrent}
        style={({ pressed }) => [
          footerStyles.button,
          {
            backgroundColor: bg,
            opacity: pressed && !isCurrent ? 0.85 : 1,
          },
        ]}
      >
        <Feather name={iconName} size={18} color={color} />
        <Text
          style={[
            footerStyles.label,
            { color, fontFamily: fontFamily.bold },
          ]}
        >
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md + 2,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingBottom: spacing.lg,
  },
  headerLabel: {
    fontSize: 14,
    letterSpacing: -0.1,
  },
  headerToggle: {
    marginLeft: "auto",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  toggleLabel: {
    fontSize: 11,
  },
  toggleTrack: {
    width: 40,
    height: 24,
    borderRadius: radii.pill,
    position: "relative",
  },
  toggleThumb: {
    position: "absolute",
    top: 3,
    width: 18,
    height: 18,
    borderRadius: 9,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  titleSection: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 30,
    letterSpacing: -1.2,
    lineHeight: 33,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
  },
  contextWrap: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingBottom: spacing.xxl,
  },
  contextCard: {
    borderRadius: radii.lg,
    overflow: "hidden",
  },
  contextHeader: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  contextEyebrow: {
    fontSize: 11,
    marginBottom: 2,
  },
  contextTotalRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  contextTotal: {
    fontSize: 16,
  },
  contextBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  contextRow: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  contextRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 2,
  },
  contextRowIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  contextRowMeta: {
    fontSize: 12,
  },
  emptyCard: {
    borderRadius: radii.lg,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    gap: spacing.md,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTextWrap: {
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 15,
    marginBottom: 6,
  },
  emptyHelp: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: radii.md,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: spacing.xs,
  },
  emptyButtonText: {
    fontSize: 13,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    paddingTop: 14,
  },
  dot: {
    height: 5,
    borderRadius: radii.pill,
  },
  benefits: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingTop: spacing.xxl + 4,
  },
  benefitsEyebrow: {
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: spacing.xs,
  },
  benefitsLead: {
    fontSize: 12,
    lineHeight: 19,
    marginBottom: spacing.lg,
  },
  benefitList: {
    gap: spacing.sm,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  benefitIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  benefitLabel: {
    flex: 1,
    fontSize: 13,
  },
});

const cardStyles = StyleSheet.create({
  card: {
    height: 200,
    borderRadius: 22,
    padding: 22,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  name: {
    fontSize: 24,
    letterSpacing: -1,
    lineHeight: 26,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 2,
  },
  badgeText: {
    fontSize: 9,
    letterSpacing: 1,
  },
  ideal: {
    fontSize: 12,
    lineHeight: 17,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 3,
  },
  priceBig: {
    fontSize: 28,
    letterSpacing: -1.4,
    lineHeight: 30,
  },
  price: {
    fontSize: 22,
    letterSpacing: -0.7,
    lineHeight: 24,
  },
  customCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  customCtaText: {
    fontSize: 11,
  },
});

const footerStyles = StyleSheet.create({
  wrap: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingVertical: 17,
    borderRadius: radii.xl,
  },
  label: {
    fontSize: 15,
    letterSpacing: -0.15,
  },
});
