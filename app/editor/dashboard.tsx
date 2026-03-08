import { View, Text, StyleSheet, Pressable, Animated, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { demoReviewers } from '../../data/demo';

export default function EditorDashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const headerFade = useRef(new Animated.Value(0)).current;
  const rowAnims = useRef(demoReviewers.map(() => new Animated.Value(0))).current;
  const statsFade = useRef(new Animated.Value(0)).current;

  const accepted = demoReviewers.filter((r) => r.status === 'accepted').length;

  useEffect(() => {
    Animated.timing(headerFade, { toValue: 1, duration: 400, useNativeDriver: true }).start();

    demoReviewers.forEach((_, i) => {
      setTimeout(() => {
        Animated.spring(rowAnims[i], { toValue: 1, tension: 70, friction: 11, useNativeDriver: true }).start();
      }, i * 120 + 350);
    });

    setTimeout(() => {
      Animated.spring(statsFade, { toValue: 1, tension: 60, friction: 10, useNativeDriver: true }).start();
    }, demoReviewers.length * 120 + 550);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Spacing.xl }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Editor badge */}
        <View style={styles.editorBadge}>
          <Ionicons name="create-outline" size={13} color={Colors.purple} />
          <Text style={styles.editorBadgeText}>Editor View</Text>
        </View>

        <Animated.View style={{ opacity: headerFade, transform: [{ translateY: headerFade.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }}>
          <Text style={styles.sectionLabel}>PAPER UNDER REVIEW</Text>
          <Text style={styles.paperTitle}>
            Role of Kupffer cells in hepatic inflammation during cholestatic liver disease
          </Text>
          <Text style={styles.paperMeta}>Nature Immunology · Submitted March 8, 2026</Text>
        </Animated.View>

        {/* Simultaneous invite counter */}
        <View style={styles.counterCard}>
          <View style={styles.counterRow}>
            <Ionicons name="people" size={18} color={Colors.purple} />
            <Text style={styles.counterLabel}>Reviewers Notified Simultaneously</Text>
          </View>
          <Text style={styles.counterNum}>{demoReviewers.length}</Text>
        </View>

        {/* Reviewer list */}
        <View style={styles.reviewerList}>
          {demoReviewers.map((r, i) => (
            <Animated.View
              key={i}
              style={[
                styles.reviewerRow,
                {
                  opacity: rowAnims[i],
                  transform: [{ translateX: rowAnims[i].interpolate({ inputRange: [0, 1], outputRange: [-16, 0] }) }],
                },
              ]}
            >
              <View style={[styles.statusCircle, r.status === 'accepted' ? styles.statusAccepted : styles.statusPending]}>
                {r.status === 'accepted' ? (
                  <Ionicons name="checkmark" size={13} color="#FFF" />
                ) : (
                  <View style={styles.pendingInner} />
                )}
              </View>
              <View style={styles.reviewerInfo}>
                <Text style={styles.reviewerName}>{r.name}</Text>
                <Text style={styles.reviewerTime}>{r.timeAgo}</Text>
              </View>
              <View style={[styles.statusPill, r.status === 'accepted' ? styles.pillAccepted : styles.pillPending]}>
                <Text style={[styles.pillText, r.status === 'accepted' ? styles.pillTextAccepted : styles.pillTextPending]}>
                  {r.status === 'accepted' ? 'Accepted' : 'Pending'}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>

        {/* Progress */}
        <Animated.View
          style={[
            styles.progressCard,
            { opacity: statsFade, transform: [{ translateY: statsFade.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] },
          ]}
        >
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(accepted / 2) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>
            <Text style={styles.progressHighlight}>{accepted}/2</Text> slots filled — review in progress
          </Text>
        </Animated.View>

        {/* Time comparison */}
        <Animated.View
          style={[
            styles.timeCard,
            { opacity: statsFade, transform: [{ translateY: statsFade.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] },
          ]}
        >
          <View style={styles.timeRow}>
            <Ionicons name="timer-outline" size={18} color={Colors.cta} />
            <View>
              <Text style={styles.timeLabel}>Average time to assignment</Text>
              <Text style={styles.timeValue}>23 minutes</Text>
            </View>
          </View>
          <View style={styles.compareRow}>
            <Ionicons name="alert-circle-outline" size={15} color={Colors.textDim} />
            <Text style={styles.compareText}>ScholarOne average: 15 days per invite attempt</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xs },
  editorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: Colors.purpleGlow,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.full,
    marginBottom: Spacing.md,
  },
  editorBadgeText: { fontSize: 12, fontWeight: '600', color: Colors.purple },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, letterSpacing: 1.3, marginBottom: Spacing.sm },
  paperTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 29,
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  paperMeta: { fontSize: 14, color: Colors.textMuted, marginBottom: Spacing.lg },
  counterCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm + 2 },
  counterLabel: { fontSize: 14, color: Colors.textSecondary, fontWeight: '500' },
  counterNum: { fontSize: 28, fontWeight: '700', color: Colors.purple },
  reviewerList: { gap: Spacing.xs + 3, marginBottom: Spacing.lg },
  reviewerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  statusCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  statusAccepted: { backgroundColor: Colors.success },
  statusPending: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: Colors.textDim },
  pendingInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.textDim },
  reviewerInfo: { flex: 1 },
  reviewerName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  reviewerTime: { fontSize: 12, color: Colors.textMuted, marginTop: 1 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  pillAccepted: { backgroundColor: 'rgba(34,197,94,0.12)' },
  pillPending: { backgroundColor: 'rgba(63,63,70,0.3)' },
  pillText: { fontSize: 12, fontWeight: '600' },
  pillTextAccepted: { color: Colors.success },
  pillTextPending: { color: Colors.textMuted },
  progressCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.sm + 4,
  },
  progressBar: {
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.sm + 2,
  },
  progressFill: { height: '100%', backgroundColor: Colors.success, borderRadius: 3 },
  progressText: { fontSize: 14, color: Colors.textSecondary },
  progressHighlight: { color: Colors.success, fontWeight: '700' },
  timeCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.md },
  timeLabel: { fontSize: 13, color: Colors.textMuted },
  timeValue: { fontSize: 22, fontWeight: '700', color: Colors.cta, letterSpacing: -0.3 },
  compareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: Spacing.sm + 2,
    borderRadius: Radius.sm,
  },
  compareText: { fontSize: 13, color: Colors.textMuted, flex: 1 },
});
