import { View, Text, StyleSheet, Pressable, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';

export default function ORCIDConnectScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);

  const handleConnect = () => {
    setLoading(true);
    setTimeout(() => {
      router.push('/onboarding/profile');
    }, 1800);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader showBack onBack={() => router.back()} />

      <View style={styles.center}>
        {/* ORCID badge */}
        <View style={styles.orcidCircle}>
          <Text style={styles.orcidId}>iD</Text>
        </View>

        <Text style={styles.heading}>Connect your ORCID</Text>
        <Text style={styles.sub}>
          We'll pull your publication history automatically — no forms to fill out.
        </Text>

        {/* Features */}
        <View style={styles.features}>
          <Feature icon="flash-outline" text="Takes less than 10 seconds" />
          <Feature icon="lock-closed-outline" text="Read-only access to your profile" />
          <Feature icon="sparkles-outline" text="Builds your expertise profile automatically" />
        </View>
      </View>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Pressable
          style={({ pressed }) => [
            styles.orcidBtn,
            pressed && styles.pressed,
            loading && { opacity: 0.7 },
          ]}
          onPress={handleConnect}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <View style={styles.orcidSmall}>
                <Text style={styles.orcidSmallText}>iD</Text>
              </View>
              <Text style={styles.orcidBtnText}>Sign in with ORCID</Text>
            </>
          )}
        </Pressable>

        <Text style={styles.privacy}>
          We only read your publication list. Your data stays private.
        </Text>
      </View>
    </View>
  );
}

function Feature({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.feature}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon as any} size={16} color={Colors.purple} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  orcidCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.orcid,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  orcidId: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  sub: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: Spacing.sm + 2,
    marginBottom: Spacing['2xl'],
    paddingHorizontal: Spacing.md,
  },
  features: {
    alignSelf: 'stretch',
    gap: Spacing.md,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    fontSize: 15,
    color: Colors.textSecondary,
    flex: 1,
  },
  bottom: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  orcidBtn: {
    backgroundColor: Colors.orcid,
    height: 56,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
  },
  orcidBtnText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  orcidSmall: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orcidSmallText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  privacy: {
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});
