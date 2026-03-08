import { View, Text, StyleSheet, Pressable, ScrollView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { demoPapers } from '../../data/demo';

export default function ReviewerDashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const cardAnims = useRef(demoPapers.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    demoPapers.forEach((_, i) => {
      setTimeout(() => {
        Animated.spring(cardAnims[i], {
          toValue: 1,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }).start();
      }, i * 180 + 200);
    });
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader rightIcon="notifications-outline" />

      {/* Greeting */}
      <View style={styles.greeting}>
        <Text style={styles.greetingText}>Hi, Wagdi</Text>
        <Text style={styles.greetingSub}>You have new review matches</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + Spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Section label */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionLabel}>NEW MATCHES</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{demoPapers.length}</Text>
          </View>
        </View>

        {/* Paper Cards */}
        {demoPapers.map((paper, i) => (
          <Animated.View
            key={paper.id}
            style={{
              opacity: cardAnims[i],
              transform: [
                {
                  translateY: cardAnims[i].interpolate({
                    inputRange: [0, 1],
                    outputRange: [24, 0],
                  }),
                },
              ],
            }}
          >
            <Pressable
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              onPress={() => router.push(`/reviewer/paper/${paper.id}`)}
            >
              {/* Field + Match score row */}
              <View style={styles.cardTop}>
                <View style={styles.fieldChip}>
                  <Ionicons name={paper.fieldIcon as any} size={12} color={Colors.purple} />
                  <Text style={styles.fieldText}>{paper.field}</Text>
                </View>
                <MatchBadge score={paper.matchScore} />
              </View>

              {/* Title */}
              <Text style={styles.cardTitle} numberOfLines={2}>{paper.title}</Text>
              <Text style={styles.cardJournal}>{paper.journal} · {paper.wordCount.toLocaleString()} words</Text>

              {/* Stats */}
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
                  <Text style={styles.statText}>{paper.deadline} days</Text>
                </View>
                <View style={styles.statDot} />
                <View style={styles.statItem}>
                  <Ionicons name="cash-outline" size={14} color={Colors.cta} />
                  <Text style={[styles.statText, { color: Colors.cta, fontWeight: '700' }]}>
                    ${paper.compensation}
                  </Text>
                </View>
              </View>

              {/* Buttons */}
              <View style={styles.cardActions}>
                <Pressable style={styles.declineBtn}>
                  <Text style={styles.declineText}>Decline</Text>
                </Pressable>
                <Pressable
                  style={styles.viewBtn}
                  onPress={() => router.push(`/reviewer/paper/${paper.id}`)}
                >
                  <Text style={styles.viewText}>View Details</Text>
                  <Ionicons name="chevron-forward" size={14} color="#FFF" />
                </Pressable>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

function MatchBadge({ score }: { score: number }) {
  const color = score >= 90 ? Colors.success : score >= 70 ? Colors.warning : Colors.textMuted;
  const bg =
    score >= 90
      ? 'rgba(34,197,94,0.12)'
      : score >= 70
        ? 'rgba(245,158,11,0.12)'
        : 'rgba(113,113,122,0.12)';
  return (
    <View style={[styles.matchBadge, { backgroundColor: bg }]}>
      <View style={[styles.matchDot, { backgroundColor: color }]} />
      <Text style={[styles.matchText, { color }]}>{score}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  greeting: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -0.6,
  },
  greetingSub: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.5,
  },
  countBadge: {
    backgroundColor: Colors.purple,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg - 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  cardPressed: {
    backgroundColor: Colors.cardHover,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm + 4,
  },
  fieldChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.purpleGlow,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  fieldText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.purple,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  matchDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  matchText: {
    fontSize: 13,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 23,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  cardJournal: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    marginBottom: Spacing.md + 2,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: Radius.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textDim,
  },
  cardActions: {
    flexDirection: 'row',
    gap: Spacing.sm + 2,
  },
  declineBtn: {
    flex: 1,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  declineText: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  viewBtn: {
    flex: 1.5,
    height: 44,
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.purple,
  },
  viewText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
});
