import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';

export default function AcceptConfirmationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const checkScale = useRef(new Animated.Value(0)).current;
  const contentFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(checkScale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.timing(contentFade, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader />

      <View style={styles.center}>
        <Animated.View style={[styles.checkWrap, { transform: [{ scale: checkScale }], opacity: checkScale }]}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={40} color="#FFF" />
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: contentFade,
              transform: [{ translateY: contentFade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }],
            },
          ]}
        >
          <Text style={styles.heading}>You're in.</Text>
          <Text style={styles.sub}>Your review assignment has been confirmed.{'\n'}The author has been notified.</Text>

          <View style={styles.infoCards}>
            <InfoRow icon="calendar-outline" label="Review Due" value="March 22, 2026" />
            <InfoRow icon="cash-outline" label="Compensation" value="$250 USD" />
            <InfoRow icon="document-text-outline" label="Next Step" value="Full manuscript within 24 hours" />
          </View>
        </Animated.View>
      </View>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          onPress={() => router.push('/editor/dashboard')}
        >
          <Ionicons name="swap-horizontal" size={18} color={Colors.bg} />
          <Text style={styles.primaryBtnText}>Switch to Editor View</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.ghostBtn, pressed && styles.pressed]}
          onPress={() => router.push('/reviewer/dashboard')}
        >
          <Text style={styles.ghostBtnText}>Back to Dashboard</Text>
        </Pressable>
      </View>
    </View>
  );
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon as any} size={18} color={Colors.purple} />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  checkWrap: { marginBottom: Spacing.xl },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.cta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: { alignItems: 'center', width: '100%' },
  heading: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -0.5,
    marginBottom: Spacing.sm,
  },
  sub: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  infoCards: { width: '100%', gap: Spacing.sm + 2 },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.card,
    padding: Spacing.md + 2,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 12, color: Colors.textMuted, fontWeight: '500', marginBottom: 2 },
  infoValue: { fontSize: 16, color: Colors.text, fontWeight: '600' },
  bottom: { paddingHorizontal: Spacing.lg, gap: Spacing.sm + 2 },
  primaryBtn: {
    backgroundColor: Colors.cta,
    height: 56,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  primaryBtnText: { fontSize: 17, fontWeight: '700', color: Colors.bg },
  ghostBtn: {
    height: 52,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: { fontSize: 16, fontWeight: '500', color: Colors.textMuted },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
});
