import {
  View, Text, StyleSheet, Pressable, ScrollView, Animated, Modal,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../../constants/theme';
import { demoPapers } from '../../../data/demo';

export default function PaperDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const fadeIn = useRef(new Animated.Value(0)).current;
  const [showAgreement, setShowAgreement] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const paper = demoPapers.find((p) => p.id === Number(id)) || demoPapers[0];

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, []);

  const scoreColor =
    paper.matchScore >= 90 ? Colors.success : paper.matchScore >= 70 ? Colors.warning : Colors.textMuted;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 120 }]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{ opacity: fadeIn, transform: [{ translateY: fadeIn.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }}
        >
          {/* Field */}
          <View style={styles.fieldChip}>
            <Ionicons name={paper.fieldIcon as any} size={12} color={Colors.purple} />
            <Text style={styles.fieldText}>{paper.field}</Text>
          </View>

          <Text style={styles.title}>{paper.title}</Text>
          <Text style={styles.journal}>{paper.journal} · {paper.wordCount.toLocaleString()} words</Text>

          {/* Stats */}
          <View style={styles.statsCard}>
            <StatBlock label="Match" value={`${paper.matchScore}%`} color={scoreColor} />
            <View style={styles.divider} />
            <StatBlock label="Deadline" value={`${paper.deadline} days`} />
            <View style={styles.divider} />
            <StatBlock label="Pay" value={`$${paper.compensation}`} color={Colors.cta} />
          </View>

          {/* Abstract */}
          <Text style={styles.sectionLabel}>ABSTRACT</Text>
          <Text style={styles.abstract}>{paper.abstract}</Text>

          {/* Match reasons */}
          <Text style={styles.sectionLabel}>WHY YOU WERE MATCHED</Text>
          {paper.matchReasons.map((r, i) => (
            <View key={i} style={styles.reasonRow}>
              <View style={styles.reasonIcon}>
                <Ionicons name={r.icon as any} size={16} color={Colors.purple} />
              </View>
              <Text style={styles.reasonText}>{r.text}</Text>
            </View>
          ))}
        </Animated.View>
      </ScrollView>

      {/* Bottom bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View>
          <Text style={styles.bottomPay}>${paper.compensation}</Text>
          <Text style={styles.bottomDeadline}>{paper.deadline}-day deadline</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.acceptBtn, pressed && { opacity: 0.85 }]}
          onPress={() => setShowAgreement(true)}
        >
          <Text style={styles.acceptBtnText}>Accept Review</Text>
        </Pressable>
      </View>

      {/* Agreement Modal */}
      <Modal visible={showAgreement} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { paddingBottom: insets.bottom + Spacing.lg }]}>
            <Text style={styles.modalTitle}>Review Agreement</Text>
            <Text style={styles.modalSub}>
              By accepting, you agree to the following terms:
            </Text>

            <View style={styles.modalTerms}>
              <Text style={styles.term}>
                • Submit your review within {paper.deadline} days of acceptance
              </Text>
              <Text style={styles.term}>
                • Provide a thorough, constructive evaluation following SciRev quality guidelines
              </Text>
              <Text style={styles.term}>
                • Disclose any conflicts of interest
              </Text>
              <Text style={styles.term}>
                • Maintain confidentiality of the manuscript
              </Text>
            </View>

            <Pressable
              style={styles.checkboxRow}
              onPress={() => setAgreed(!agreed)}
            >
              <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                {agreed && <Ionicons name="checkmark" size={14} color="#FFF" />}
              </View>
              <Text style={styles.checkboxLabel}>
                I agree to complete this review by the deadline
              </Text>
            </Pressable>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.modalCancel}
                onPress={() => { setShowAgreement(false); setAgreed(false); }}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalConfirm, !agreed && { opacity: 0.4 }]}
                onPress={() => {
                  if (agreed) {
                    setShowAgreement(false);
                    router.push('/reviewer/confirm');
                  }
                }}
                disabled={!agreed}
              >
                <Text style={styles.modalConfirmText}>Confirm & Accept</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function StatBlock({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, color ? { color } : null]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm },
  fieldChip: {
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
  fieldText: { fontSize: 12, fontWeight: '600', color: Colors.purple },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 31,
    letterSpacing: -0.4,
    marginBottom: Spacing.xs + 2,
  },
  journal: { fontSize: 14, color: Colors.textMuted, marginBottom: Spacing.lg },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.xl,
  },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValue: { fontSize: 18, fontWeight: '700', color: Colors.text },
  divider: { width: 1, backgroundColor: Colors.cardBorder },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.3,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  abstract: { fontSize: 15, color: Colors.textSecondary, lineHeight: 24, marginBottom: Spacing.lg },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: Spacing.sm + 2,
  },
  reasonIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reasonText: { fontSize: 15, color: Colors.text, fontWeight: '500', flex: 1 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.bg,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  bottomPay: { fontSize: 20, fontWeight: '700', color: Colors.text },
  bottomDeadline: { fontSize: 13, color: Colors.textMuted },
  acceptBtn: {
    backgroundColor: Colors.cta,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: Radius.lg,
  },
  acceptBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: Colors.bgElevated,
    borderTopLeftRadius: Radius['2xl'],
    borderTopRightRadius: Radius['2xl'],
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  modalTitle: { fontSize: 22, fontWeight: '700', color: Colors.text, marginBottom: Spacing.xs + 2 },
  modalSub: { fontSize: 15, color: Colors.textSecondary, marginBottom: Spacing.lg },
  modalTerms: { gap: Spacing.sm + 4, marginBottom: Spacing.lg },
  term: { fontSize: 14, color: Colors.textSecondary, lineHeight: 21, paddingLeft: Spacing.xs },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.textDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.cta,
    borderColor: Colors.cta,
  },
  checkboxLabel: { fontSize: 14, color: Colors.text, fontWeight: '500', flex: 1 },
  modalActions: { flexDirection: 'row', gap: Spacing.sm + 2 },
  modalCancel: {
    flex: 1,
    height: 52,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  modalCancelText: { fontSize: 16, fontWeight: '500', color: Colors.textMuted },
  modalConfirm: {
    flex: 1.5,
    height: 52,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.cta,
  },
  modalConfirmText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});
