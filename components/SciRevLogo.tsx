import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';

type Props = {
  size?: 'sm' | 'md' | 'lg';
};

const sizes = {
  sm: { fontSize: 22, iconSize: 12, iconWrap: 20, gap: 2 },
  md: { fontSize: 34, iconSize: 18, iconWrap: 30, gap: 4 },
  lg: { fontSize: 48, iconSize: 24, iconWrap: 40, gap: 6 },
};

export default function SciRevLogo({ size = 'lg' }: Props) {
  const s = sizes[size];

  return (
    <View style={styles.container}>
      <View style={styles.wordmark}>
        <Text style={[styles.sci, { fontSize: s.fontSize }]}>Sci</Text>
        <Text style={[styles.rev, { fontSize: s.fontSize }]}>Rev</Text>
      </View>
      <View style={[styles.iconWrap, { width: s.iconWrap, height: s.iconWrap, borderRadius: s.iconWrap / 2 }]}>
        <Ionicons name="search" size={s.iconSize} color={Colors.purple} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 6,
  },
  wordmark: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  sci: {
    fontWeight: '800',
    color: Colors.purple,
    letterSpacing: -1,
  },
  rev: {
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -1,
  },
  iconWrap: {
    backgroundColor: Colors.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
