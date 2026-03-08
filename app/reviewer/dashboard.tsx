import { View, Text, StyleSheet, Pressable, ScrollView, Animated, Dimensions, AppState } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { demoPapers } from '../../data/demo';

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = SCREEN_W * 0.7;
const CARD_GAP = 12;

export default function ReviewerDashboardScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ hasRequests?: string }>();
  const insets = useSafeAreaInsets();
  const [hasRequests, setHasRequests] = useState(params.hasRequests === '1');
  const cardAnims = useRef(demoPapers.map(() => new Animated.Value(0))).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const emptyFade = useRef(new Animated.Value(0)).current;
  const readyToReveal = useRef(false);

  // Empty state: start a 5s timer, then reveal when user comes back or timer completes
  useEffect(() => {
    if (hasRequests) return;

    Animated.timing(emptyFade, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // After 5 seconds, mark ready — reveal on next app foreground or immediately if still active
    const timer = setTimeout(() => {
      readyToReveal.current = true;
      // If user is still looking at the app, reveal after a beat
      if (AppState.currentState === 'active') {
        setTimeout(() => revealRequests(), 500);
      }
    }, 5000);

    // When user comes back from background, reveal if ready
    const appSub = AppState.addEventListener('change', (state) => {
      if (state === 'active' && readyToReveal.current) {
        setTimeout(() => revealRequests(), 300);
      }
    });

    return () => {
      clearTimeout(timer);
      appSub.remove();
    };
  }, [hasRequests]);

  // Animate cards when requests appear
  useEffect(() => {
    if (!hasRequests) return;

    demoPapers.forEach((_, i) => {
      setTimeout(() => {
        Animated.spring(cardAnims[i], {
          toValue: 1,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }).start();
      }, i * 150 + 200);
    });

    setTimeout(() => {
      Animated.spring(progressAnim, {
        toValue: 1,
        tension: 65,
        friction: 11,
        useNativeDriver: true,
      }).start();
    }, demoPapers.length * 150 + 400);
  }, [hasRequests]);

  const revealRequests = () => {
    setHasRequests(true);
  };

  // ─── EMPTY STATE ───
  if (!hasRequests) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LogoHeader rightIcon="notifications-outline" />

        <Animated.View style={[styles.emptyWrap, { opacity: emptyFade }]}>
          {/* Logo */}
          <View style={styles.emptyLogoWrap}>
            <View style={styles.emptyLogoRing}>
              <Ionicons name="person" size={36} color={Colors.purple} />
            </View>
          </View>

          <Text style={styles.emptyGreeting}>Welcome, Wagdi!</Text>
          <Text style={styles.emptyTitle}>Your profile is ready</Text>
          <Text style={styles.emptySub}>
            We're matching you with papers that fit your expertise. You'll be notified when new review requests arrive.
          </Text>

          {/* Empty sections preview */}
          <View style={styles.emptySection}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionLabel}>REQUESTS</Text>
              <View style={[styles.countBadge, { backgroundColor: Colors.textDim }]}>
                <Text style={styles.countText}>0</Text>
              </View>
            </View>
            <View style={styles.emptyCard}>
              <Ionicons name="mail-outline" size={28} color={Colors.textDim} />
              <Text style={styles.emptyCardText}>No requests yet</Text>
              <Text style={styles.emptyCardHint}>Review requests will appear here</Text>
            </View>
          </View>

          <View style={styles.emptySection}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionLabel}>IN PROGRESS</Text>
            </View>
            <View style={styles.emptyCard}>
              <Ionicons name="document-text-outline" size={28} color={Colors.textDim} />
              <Text style={styles.emptyCardText}>No reviews in progress</Text>
            </View>
          </View>
        </Animated.View>
      </View>
    );
  }

  // ─── POPULATED STATE (after notification) ───
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader rightIcon="notifications-outline" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + Spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Hi, Wagdi</Text>
          <Text style={styles.greetingSub}>You have new review matches</Text>
        </View>

        {/* Requests section */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionLabel}>REQUESTS</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{demoPapers.length}</Text>
          </View>
        </View>

        {/* Horizontal card scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsRow}
          decelerationRate="fast"
          snapToInterval={CARD_W + CARD_GAP}
          snapToAlignment="start"
        >
          {demoPapers.map((paper, i) => (
            <Animated.View
              key={paper.id}
              style={[
                styles.cardWrap,
                {
                  opacity: cardAnims[i],
                  transform: [
                    {
                      translateY: cardAnims[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: [24, 0],
                      }),
                    },
                    {
                      scale: cardAnims[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.95, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Pressable
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
                onPress={() => router.push(`/reviewer/paper/${paper.id}`)}
              >
                {/* Field + Match score */}
                <View style={styles.cardTop}>
                  <View style={styles.fieldChip}>
                    <Ionicons name={paper.fieldIcon as any} size={12} color={Colors.purple} />
                    <Text style={styles.fieldText}>{paper.field}</Text>
                  </View>
                  <MatchBadge score={paper.matchScore} />
                </View>

                {/* Title */}
                <Text style={styles.cardTitle} numberOfLines={3}>{paper.title}</Text>
                <Text style={styles.cardJournal}>{paper.journal}</Text>
                <Text style={styles.cardWords}>{paper.wordCount.toLocaleString()} words</Text>

                {/* Stats */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Ionicons name="time-outline" size={13} color={Colors.textMuted} />
                    <Text style={styles.statText}>{paper.deadline}d</Text>
                  </View>
                  <View style={styles.statDot} />
                  <View style={styles.statItem}>
                    <Ionicons name="cash-outline" size={13} color={Colors.cta} />
                    <Text style={[styles.statText, { color: Colors.cta, fontWeight: '700' }]}>
                      ${paper.compensation}
                    </Text>
                  </View>
                </View>

                {/* Action */}
                <Pressable
                  style={styles.viewBtn}
                  onPress={() => router.push(`/reviewer/paper/${paper.id}`)}
                >
                  <Text style={styles.viewText}>View Details</Text>
                  <Ionicons name="chevron-forward" size={14} color="#FFF" />
                </Pressable>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>

        {/* In Progress section */}
        <View style={[styles.sectionRow, { marginTop: Spacing.lg }]}>
          <Text style={styles.sectionLabel}>IN PROGRESS</Text>
        </View>

        <Animated.View
          style={{
            opacity: progressAnim,
            transform: [
              {
                translateY: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          }}
        >
          <View style={styles.progressCard}>
            <View style={styles.progressIconWrap}>
              <Ionicons name="document-text" size={24} color={Colors.purple} />
            </View>
            <View style={styles.progressInfo}>
              <Text style={styles.progressEmpty}>No reviews in progress</Text>
              <Text style={styles.progressHint}>Accept a request above to get started</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textDim} />
          </View>
        </Animated.View>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: 0,
  },

  /* ─── Empty state ─── */
  emptyWrap: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  emptyLogoWrap: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  emptyLogoRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: Colors.purpleBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
  },
  emptyGreeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.success,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySub: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  emptySection: {
    marginBottom: Spacing.lg,
  },
  emptyCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderStyle: 'dashed',
    paddingVertical: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyCardText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  emptyCardHint: {
    fontSize: 13,
    color: Colors.textDim,
  },

  /* ─── Greeting ─── */
  greeting: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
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

  /* Section headers */
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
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

  /* Horizontal cards */
  cardsRow: {
    paddingHorizontal: Spacing.lg,
    gap: CARD_GAP,
  },
  cardWrap: {
    width: CARD_W,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    height: '100%',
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
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 22,
    letterSpacing: -0.2,
    marginBottom: 6,
  },
  cardJournal: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  cardWords: {
    fontSize: 11,
    color: Colors.textDim,
    marginBottom: Spacing.sm + 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm + 4,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: Radius.sm,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textDim,
  },
  viewBtn: {
    height: 40,
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.purple,
  },
  viewText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },

  /* In Progress */
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginHorizontal: Spacing.lg,
    padding: Spacing.md + 2,
    gap: Spacing.md,
  },
  progressIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressInfo: {
    flex: 1,
  },
  progressEmpty: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  progressHint: {
    fontSize: 13,
    color: Colors.textMuted,
  },
});
