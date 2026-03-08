import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SciRevLogo from '../components/SciRevLogo';
import { Colors, Spacing, Radius } from '../constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Ambient purple glow behind logo */}
      <View style={styles.glowContainer}>
        <LinearGradient
          colors={['rgba(139,92,246,0.08)', 'transparent']}
          style={styles.glow}
          start={{ x: 0.5, y: 0.3 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>

      {/* Center content */}
      <View style={styles.center}>
        <SciRevLogo size="lg" />

        <View style={styles.textBlock}>
          <Text style={styles.tagline}>
            Peer review, finally{'\n'}worth your time.
          </Text>
          <Text style={styles.sub}>
            Get matched to papers in your field.{'\n'}Review on your schedule. Get paid.
          </Text>
        </View>
      </View>

      {/* Bottom buttons */}
      <View style={[styles.bottom, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]}
          onPress={() => router.push('/onboarding/orcid')}
        >
          <Text style={styles.btnPrimaryText}>Join as Reviewer</Text>
          <Ionicons name="arrow-forward" size={18} color={Colors.bg} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btnSecondary, pressed && styles.pressed]}
          onPress={() => router.push('/editor/dashboard')}
        >
          <Text style={styles.btnSecondaryText}>I'm an Editor</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  glowContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  glow: {
    width: 400,
    height: 500,
    marginTop: 80,
    borderRadius: 200,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  textBlock: {
    marginTop: Spacing['2xl'],
    alignItems: 'center',
  },
  tagline: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  sub: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: Spacing.md,
  },
  bottom: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm + 4,
  },
  btnPrimary: {
    backgroundColor: Colors.cta,
    height: 56,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  btnPrimaryText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.bg,
  },
  btnSecondary: {
    height: 56,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
  },
  btnSecondaryText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});
