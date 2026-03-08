import { View, Text, StyleSheet, Pressable, Animated, Easing, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SciRevLogo from '../../components/SciRevLogo';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { demoPublications, demoExpertiseFields } from '../../data/demo';

type Phase = 'analyzing' | 'found' | 'building' | 'profile';

const PROFILE = {
  name: 'Dr. Wagdi Almishri',
  institution: 'University of Calgary',
  hIndex: 18,
  publications: demoPublications.length,
  citations: 1247,
  fields: demoExpertiseFields,
};

export default function ProfileBuildingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<Phase>('analyzing');

  // Animations for status text
  const textFade = useRef(new Animated.Value(0)).current;
  // Animations for profile card
  const profileFade = useRef(new Animated.Value(0)).current;
  const profileSlide = useRef(new Animated.Value(40)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;
  const nameSlide = useRef(new Animated.Value(20)).current;
  const nameFade = useRef(new Animated.Value(0)).current;
  const statsSlide = useRef(new Animated.Value(20)).current;
  const statsFade = useRef(new Animated.Value(0)).current;
  const tagsFade = useRef(new Animated.Value(0)).current;
  const pubsFade = useRef(new Animated.Value(0)).current;
  const pubsSlide = useRef(new Animated.Value(20)).current;
  const btnFade = useRef(new Animated.Value(0)).current;
  const btnSlide = useRef(new Animated.Value(20)).current;
  const checkScale = useRef(new Animated.Value(0)).current;
  const ringRotate = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(0.3)).current;

  // Spinning ring during loading phases
  useEffect(() => {
    if (phase !== 'profile') {
      Animated.loop(
        Animated.timing(ringRotate, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ).start();
    }
  }, [phase]);

  // Glow pulse on avatar
  useEffect(() => {
    if (phase === 'profile') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowPulse, {
            toValue: 0.7,
            duration: 1500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(glowPulse, {
            toValue: 0.3,
            duration: 1500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ).start();
    }
  }, [phase]);

  const fadeInText = () =>
    Animated.timing(textFade, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    });

  const fadeOutText = () =>
    Animated.timing(textFade, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    });

  useEffect(() => {
    // Phase 1: Analyzing profile...
    fadeInText().start();

    const t1 = setTimeout(() => {
      fadeOutText().start(() => {
        setPhase('found');
        fadeInText().start();
      });
    }, 1200);

    const t2 = setTimeout(() => {
      fadeOutText().start(() => {
        setPhase('building');
        fadeInText().start();
      });
    }, 2600);

    const t3 = setTimeout(() => {
      fadeOutText().start(() => {
        setPhase('profile');
        // Staggered profile card animations
        Animated.parallel([
          Animated.timing(profileFade, { toValue: 1, duration: 500, useNativeDriver: true }),
          Animated.timing(profileSlide, { toValue: 0, duration: 500, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
        ]).start();

        setTimeout(() => {
          Animated.spring(avatarScale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }).start();
        }, 100);

        setTimeout(() => {
          Animated.spring(checkScale, { toValue: 1, tension: 80, friction: 6, useNativeDriver: true }).start();
        }, 400);

        setTimeout(() => {
          Animated.parallel([
            Animated.timing(nameFade, { toValue: 1, duration: 400, useNativeDriver: true }),
            Animated.timing(nameSlide, { toValue: 0, duration: 400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
          ]).start();
        }, 500);

        setTimeout(() => {
          Animated.parallel([
            Animated.timing(statsFade, { toValue: 1, duration: 400, useNativeDriver: true }),
            Animated.timing(statsSlide, { toValue: 0, duration: 400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
          ]).start();
        }, 700);

        setTimeout(() => {
          Animated.timing(tagsFade, { toValue: 1, duration: 400, useNativeDriver: true }).start();
        }, 900);

        setTimeout(() => {
          Animated.parallel([
            Animated.timing(pubsFade, { toValue: 1, duration: 400, useNativeDriver: true }),
            Animated.timing(pubsSlide, { toValue: 0, duration: 400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
          ]).start();
        }, 1100);

        setTimeout(() => {
          Animated.parallel([
            Animated.timing(btnFade, { toValue: 1, duration: 400, useNativeDriver: true }),
            Animated.timing(btnSlide, { toValue: 0, duration: 400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
          ]).start();
        }, 1300);
      });
    }, 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const statusText = {
    analyzing: 'Analyzing profile...',
    found: `Found ${PROFILE.publications} publications...`,
    building: 'Building expertise profile...',
    profile: '',
  }[phase];

  const spin = ringRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Loading phases — centered text with spinner
  if (phase !== 'profile') {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.centerWrap}>
          {/* Spinning ring */}
          <Animated.View style={[styles.spinnerRing, { transform: [{ rotate: spin }] }]}>
            <View style={styles.spinnerArc} />
          </Animated.View>

          <Animated.Text style={[styles.centerText, { opacity: textFade }]}>
            {statusText}
          </Animated.Text>
        </View>
      </View>
    );
  }

  // Show top 5 recent publications
  const recentPubs = demoPublications.slice(0, 5);

  // Profile card phase
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.profileWrap,
            {
              opacity: profileFade,
              transform: [{ translateY: profileSlide }],
            },
          ]}
        >
          {/* Avatar with glow */}
          <View style={styles.avatarSection}>
            <Animated.View style={[styles.avatarGlow, { opacity: glowPulse }]} />
            <Animated.View style={[styles.avatarCircle, { transform: [{ scale: avatarScale }] }]}>
              <Ionicons name="person" size={48} color={Colors.purple} />
            </Animated.View>
            {/* Check badge */}
            <Animated.View style={[styles.checkBadge, { transform: [{ scale: checkScale }] }]}>
              <Ionicons name="checkmark-circle" size={28} color={Colors.success} />
            </Animated.View>
          </View>

          {/* Profile Created label */}
          <Animated.Text
            style={[
              styles.createdLabel,
              { opacity: nameFade, transform: [{ translateY: nameSlide }] },
            ]}
          >
            Profile Created!
          </Animated.Text>

          {/* Name + Institution */}
          <Animated.View
            style={[
              styles.nameSection,
              { opacity: nameFade, transform: [{ translateY: nameSlide }] },
            ]}
          >
            <Text style={styles.profileName}>{PROFILE.name}</Text>
            <View style={styles.instRow}>
              <Ionicons name="school-outline" size={14} color={Colors.textMuted} />
              <Text style={styles.profileInst}>{PROFILE.institution}</Text>
            </View>
          </Animated.View>

          {/* Stats row */}
          <Animated.View
            style={[
              styles.statsRow,
              { opacity: statsFade, transform: [{ translateY: statsSlide }] },
            ]}
          >
            <View style={styles.statItem}>
              <Ionicons name="document-text-outline" size={20} color={Colors.purple} />
              <Text style={styles.statValue}>{PROFILE.publications}</Text>
              <Text style={styles.statLabel}>Publications</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="trending-up-outline" size={20} color={Colors.cta} />
              <Text style={styles.statValue}>{PROFILE.hIndex}</Text>
              <Text style={styles.statLabel}>h-index</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="chatbubbles-outline" size={20} color={Colors.warning} />
              <Text style={styles.statValue}>{PROFILE.citations.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Citations</Text>
            </View>
          </Animated.View>

          {/* Expertise tags */}
          <Animated.View style={[styles.tagsSection, { opacity: tagsFade }]}>
            <Text style={styles.tagsLabel}>Expertise</Text>
            <View style={styles.tagsWrap}>
              {PROFILE.fields.map((field) => (
                <View key={field} style={styles.tag}>
                  <Ionicons name="flask-outline" size={12} color={Colors.purple} />
                  <Text style={styles.tagText}>{field}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Recent Publications */}
          <Animated.View
            style={[
              styles.pubsSection,
              { opacity: pubsFade, transform: [{ translateY: pubsSlide }] },
            ]}
          >
            <Text style={styles.pubsSectionLabel}>Recent Publications</Text>
            {recentPubs.map((pub, i) => (
              <View key={i} style={styles.pubCard}>
                <View style={styles.pubIconWrap}>
                  <Ionicons name="document-text" size={16} color={Colors.purple} />
                </View>
                <View style={styles.pubInfo}>
                  <Text style={styles.pubTitle} numberOfLines={2}>{pub.title}</Text>
                  <View style={styles.pubMetaRow}>
                    <Ionicons name="book-outline" size={11} color={Colors.textDim} />
                    <Text style={styles.pubJournal}>{pub.journal}</Text>
                    <View style={styles.pubDot} />
                    <Text style={styles.pubYear}>{pub.year}</Text>
                  </View>
                </View>
              </View>
            ))}
          </Animated.View>
        </Animated.View>
      </ScrollView>

      {/* CTA */}
      <Animated.View
        style={[
          styles.bottom,
          {
            paddingBottom: insets.bottom + Spacing.lg,
            opacity: btnFade,
            transform: [{ translateY: btnSlide }],
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [styles.ctaBtn, pressed && styles.pressed]}
          onPress={() => router.push('/reviewer/dashboard')}
        >
          <Text style={styles.ctaBtnText}>Go to Dashboard</Text>
          <Ionicons name="arrow-forward" size={18} color={Colors.bg} />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },

  /* ─── Loading / center text ─── */
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  spinnerRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: 'rgba(139, 92, 246, 0.15)',
    borderTopColor: Colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinnerArc: {},
  centerText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 0.2,
  },

  /* ─── Profile card ─── */
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.md,
  },
  profileWrap: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: Spacing.lg,
  },

  /* Avatar */
  avatarSection: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.purpleGlow,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    borderWidth: 2,
    borderColor: Colors.purpleBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: Colors.bg,
    borderRadius: 14,
  },

  /* Created label */
  createdLabel: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.success,
    marginBottom: 20,
    letterSpacing: 0.3,
  },

  /* Name */
  nameSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  instRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  profileInst: {
    fontSize: 14,
    color: Colors.textMuted,
    fontWeight: '500',
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 18,
    paddingHorizontal: 12,
    marginBottom: 28,
    width: '100%',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.cardBorder,
  },

  /* Tags */
  tagsSection: {
    width: '100%',
    alignItems: 'center',
  },
  tagsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.purpleGlow,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.purpleBorder,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.purple,
  },

  /* Publications */
  pubsSection: {
    width: '100%',
    marginTop: 28,
  },
  pubsSectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
    textAlign: 'center',
  },
  pubCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  pubIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  pubInfo: {
    flex: 1,
    gap: 4,
  },
  pubTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 18,
  },
  pubMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pubJournal: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  pubDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textDim,
  },
  pubYear: {
    fontSize: 11,
    color: Colors.textDim,
    fontWeight: '500',
  },

  /* Bottom CTA */
  bottom: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  ctaBtn: {
    backgroundColor: Colors.cta,
    height: 56,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  ctaBtnText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.bg,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});
