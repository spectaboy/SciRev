import { View, Text, StyleSheet, Pressable, Animated, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { demoPublications, demoExpertiseFields } from '../../data/demo';

type Phase = 'finding' | 'extracting' | 'building' | 'done';

export default function ProfileBuildingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<Phase>('finding');
  const [visiblePapers, setVisiblePapers] = useState(0);
  const [visibleFields, setVisibleFields] = useState(0);

  const paperAnims = useRef(demoPublications.map(() => new Animated.Value(0))).current;
  const fieldAnims = useRef(demoExpertiseFields.map(() => new Animated.Value(0))).current;
  const phaseAnim = useRef(new Animated.Value(0)).current;
  const doneAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Phase 1: "Finding..." with a pause
    Animated.timing(phaseAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    const timer1 = setTimeout(() => {
      // Phase 2: "Extracting..." — papers start appearing
      setPhase('extracting');
      let idx = 0;
      const paperInterval = setInterval(() => {
        if (idx < demoPublications.length) {
          const i = idx;
          setVisiblePapers(i + 1);
          Animated.spring(paperAnims[i], {
            toValue: 1,
            tension: 100,
            friction: 12,
            useNativeDriver: true,
          }).start();
          idx++;
          setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 30);
        } else {
          clearInterval(paperInterval);
          // Phase 3: Building profile
          setTimeout(() => {
            setPhase('building');
            // Show fields one by one
            let fi = 0;
            const fieldInterval = setInterval(() => {
              if (fi < demoExpertiseFields.length) {
                const j = fi;
                setVisibleFields(j + 1);
                Animated.spring(fieldAnims[j], {
                  toValue: 1,
                  tension: 80,
                  friction: 9,
                  useNativeDriver: true,
                }).start();
                fi++;
              } else {
                clearInterval(fieldInterval);
                // Phase 4: Done
                setTimeout(() => {
                  setPhase('done');
                  Animated.spring(doneAnim, {
                    toValue: 1,
                    tension: 60,
                    friction: 8,
                    useNativeDriver: true,
                  }).start();
                  setTimeout(() => {
                    Animated.spring(btnAnim, {
                      toValue: 1,
                      tension: 60,
                      friction: 10,
                      useNativeDriver: true,
                    }).start();
                  }, 300);
                }, 400);
              }
            }, 200);
          }, 600);
        }
      }, 100);
    }, 1500); // Pause on "Finding..." for drama

    return () => clearTimeout(timer1);
  }, []);

  const statusIcon = phase === 'done' ? 'checkmark-circle' : 'ellipse';
  const statusColor = phase === 'done' ? Colors.success : Colors.purple;
  const statusText = {
    finding: 'Finding your publications...',
    extracting: `Extracting ${visiblePapers} of ${demoPublications.length} publications...`,
    building: 'Building expertise profile...',
    done: `Profile created — ${demoExpertiseFields.length} fields detected`,
  }[phase];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader />

      {/* Status indicator */}
      <Animated.View
        style={[
          styles.status,
          {
            opacity: phaseAnim,
            transform: [
              { translateY: phaseAnim.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] }) },
            ],
          },
        ]}
      >
        <View style={[styles.statusDot, { backgroundColor: statusColor }]}>
          {phase === 'done' ? (
            <Ionicons name="checkmark" size={12} color="#FFF" />
          ) : (
            <View style={[styles.pulsingDot, { backgroundColor: statusColor }]} />
          )}
        </View>
        <Text style={[styles.statusText, phase === 'done' && { color: Colors.success }]}>
          {statusText}
        </Text>
      </Animated.View>

      {/* Expertise tags (appear in building phase) */}
      {visibleFields > 0 && (
        <View style={styles.tags}>
          {demoExpertiseFields.slice(0, visibleFields).map((field, i) => (
            <Animated.View
              key={field}
              style={[
                styles.tag,
                {
                  opacity: fieldAnims[i],
                  transform: [
                    {
                      scale: fieldAnims[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.6, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.tagText}>{field}</Text>
            </Animated.View>
          ))}
        </View>
      )}

      {/* Papers list */}
      <ScrollView
        ref={scrollRef}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {demoPublications.slice(0, visiblePapers).map((pub, i) => (
          <Animated.View
            key={i}
            style={[
              styles.paperRow,
              {
                opacity: paperAnims[i],
                transform: [
                  {
                    translateY: paperAnims[i].interpolate({
                      inputRange: [0, 1],
                      outputRange: [12, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.paperBullet} />
            <View style={styles.paperInfo}>
              <Text style={styles.paperTitle} numberOfLines={1}>{pub.title}</Text>
              <Text style={styles.paperMeta}>{pub.journal} · {pub.year}</Text>
            </View>
          </Animated.View>
        ))}
      </ScrollView>

      {/* Done state + CTA */}
      {phase === 'done' && (
        <Animated.View
          style={[
            styles.bottom,
            {
              paddingBottom: insets.bottom + Spacing.lg,
              opacity: btnAnim,
              transform: [
                { translateY: btnAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) },
              ],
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    gap: Spacing.sm + 2,
  },
  statusDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulsingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
    flex: 1,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tag: {
    backgroundColor: Colors.purpleGlow,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.purpleBorder,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.purple,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  paperRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 7,
    gap: Spacing.sm + 4,
  },
  paperBullet: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.textDim,
    marginTop: 8,
  },
  paperInfo: {
    flex: 1,
  },
  paperTitle: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
    lineHeight: 19,
  },
  paperMeta: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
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
