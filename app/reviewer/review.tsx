import { View, Text, StyleSheet, Pressable, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoHeader from '../../components/LogoHeader';
import { Colors, Spacing, Radius } from '../../constants/theme';

const SECTIONS = [
  { key: 'methodology', label: 'Methodology', placeholder: 'Evaluate the research methodology and study design...' },
  { key: 'originality', label: 'Originality', placeholder: 'Assess the novelty and contribution to the field...' },
  { key: 'significance', label: 'Significance', placeholder: 'Comment on the importance and potential impact...' },
  { key: 'clarity', label: 'Clarity', placeholder: 'Evaluate the quality of writing and presentation...' },
];

const RECS = [
  { key: 'accept', label: 'Accept', color: Colors.success },
  { key: 'minor', label: 'Minor Revision', color: Colors.purple },
  { key: 'major', label: 'Major Revision', color: Colors.warning },
  { key: 'reject', label: 'Reject', color: Colors.danger },
];

export default function ReviewScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [sections, setSections] = useState<Record<string, string>>({});
  const [rec, setRec] = useState('');

  const words = Object.values(sections).join(' ').split(/\s+/).filter(Boolean).length;
  const canSubmit = words >= 300 && rec !== '';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LogoHeader showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 110 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Role of Kupffer cells in hepatic inflammation during cholestatic liver disease
        </Text>
        <Text style={styles.journal}>Nature Immunology</Text>

        {SECTIONS.map((s) => (
          <View key={s.key} style={styles.section}>
            <Text style={styles.label}>{s.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={s.placeholder}
              placeholderTextColor={Colors.textDim}
              multiline
              textAlignVertical="top"
              value={sections[s.key] || ''}
              onChangeText={(t) => setSections((p) => ({ ...p, [s.key]: t }))}
            />
          </View>
        ))}

        <Text style={styles.label}>Overall Recommendation</Text>
        <View style={styles.recsGrid}>
          {RECS.map((r) => (
            <Pressable
              key={r.key}
              style={[
                styles.recOption,
                rec === r.key && { borderColor: r.color, backgroundColor: `${r.color}12` },
              ]}
              onPress={() => setRec(r.key)}
            >
              <View style={[styles.recDot, { backgroundColor: rec === r.key ? r.color : Colors.textDim }]} />
              <Text style={[styles.recLabel, rec === r.key && { color: r.color }]}>{r.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
        <Text style={[styles.wordCount, words >= 300 && { color: Colors.success }]}>
          {words}/300 words minimum
        </Text>
        <Pressable
          style={[styles.submitBtn, !canSubmit && { backgroundColor: Colors.cardBorder }]}
          onPress={() => canSubmit && router.push('/reviewer/payment')}
          disabled={!canSubmit}
        >
          <Text style={[styles.submitText, !canSubmit && { color: Colors.textDim }]}>Submit Review</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm },
  title: { fontSize: 18, fontWeight: '700', color: Colors.text, lineHeight: 25, marginBottom: 4 },
  journal: { fontSize: 14, color: Colors.textMuted, marginBottom: Spacing.xl },
  section: { marginBottom: Spacing.lg },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: Spacing.sm },
  input: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md,
    color: Colors.text,
    fontSize: 15,
    lineHeight: 22,
    minHeight: 100,
  },
  recsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm + 2 },
  recOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.card,
  },
  recDot: { width: 8, height: 8, borderRadius: 4 },
  recLabel: { fontSize: 14, fontWeight: '500', color: Colors.textSecondary },
  bottomBar: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.bg,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  wordCount: { fontSize: 13, color: Colors.textMuted, textAlign: 'center', marginBottom: Spacing.sm + 2 },
  submitBtn: {
    backgroundColor: Colors.cta,
    height: 56,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { fontSize: 17, fontWeight: '700', color: '#FFF' },
});
