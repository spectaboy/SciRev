import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';

const METHODS = [
  { key: 'interac', label: 'Interac e-Transfer', icon: 'swap-horizontal' },
  { key: 'wise', label: 'Wise', icon: 'globe-outline' },
  { key: 'stripe', label: 'Stripe', icon: 'card-outline' },
];

export default function PaymentConfirmationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scaleIn = useRef(new Animated.Value(0)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;
  const [method, setMethod] = useState('interac');

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleIn, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.timing(fadeIn, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader />

      <View style={styles.center}>
        <Animated.View style={{ transform: [{ scale: scaleIn }], opacity: scaleIn }}>
          <View style={styles.circle}>
            <Ionicons name="checkmark-done" size={34} color="#FFF" />
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.body,
            { opacity: fadeIn, transform: [{ translateY: fadeIn.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] },
          ]}
        >
          <Text style={styles.heading}>Review submitted</Text>
          <Text style={styles.sub}>Payment of $250 will be sent within 48 hours</Text>

          <Text style={styles.label}>PAYMENT METHOD</Text>
          {METHODS.map((m) => (
            <Pressable
              key={m.key}
              style={[styles.methodRow, method === m.key && styles.methodActive]}
              onPress={() => setMethod(m.key)}
            >
              <Ionicons name={m.icon as any} size={18} color={method === m.key ? Colors.purple : Colors.textMuted} />
              <Text style={[styles.methodText, method === m.key && { color: Colors.text }]}>{m.label}</Text>
              {method === m.key && (
                <Ionicons name="checkmark-circle" size={18} color={Colors.purple} style={{ marginLeft: 'auto' }} />
              )}
            </Pressable>
          ))}

          <View style={styles.txCard}>
            <TxRow label="Transaction ID" value="SR-2026-0847" />
            <View style={styles.txDivider} />
            <TxRow label="Amount" value="$250.00 USD" valueColor={Colors.cta} />
            <View style={styles.txDivider} />
            <View style={styles.txRow}>
              <Text style={styles.txLabel}>Status</Text>
              <View style={styles.statusPill}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Processing</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.doneBtn, pressed && { opacity: 0.85 }]}
          onPress={() => router.push('/reviewer/dashboard')}
        >
          <Text style={styles.doneBtnText}>Done</Text>
        </Pressable>
      </View>
    </View>
  );
}

function TxRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View style={styles.txRow}>
      <Text style={styles.txLabel}>{label}</Text>
      <Text style={[styles.txValue, valueColor ? { color: valueColor } : null]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.lg },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: Colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  body: { alignItems: 'center', width: '100%' },
  heading: { fontSize: 28, fontWeight: '700', color: Colors.text, letterSpacing: -0.5, marginBottom: Spacing.xs + 2 },
  sub: { fontSize: 15, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xl },
  label: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, letterSpacing: 1.2, alignSelf: 'flex-start', marginBottom: Spacing.sm + 2 },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    width: '100%',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.card,
    marginBottom: Spacing.sm,
  },
  methodActive: { borderColor: Colors.purpleBorder, backgroundColor: Colors.purpleGlow },
  methodText: { fontSize: 15, fontWeight: '500', color: Colors.textMuted },
  txCard: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginTop: Spacing.md,
  },
  txRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.sm },
  txLabel: { fontSize: 14, color: Colors.textMuted },
  txValue: { fontSize: 14, color: Colors.text, fontWeight: '600', fontFamily: 'SpaceMono' },
  txDivider: { height: 1, backgroundColor: Colors.cardBorder },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.warning },
  statusText: { fontSize: 14, color: Colors.warning, fontWeight: '600' },
  bottom: { paddingHorizontal: Spacing.lg },
  doneBtn: {
    backgroundColor: Colors.cta,
    height: 56,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: { fontSize: 17, fontWeight: '700', color: Colors.bg },
});
