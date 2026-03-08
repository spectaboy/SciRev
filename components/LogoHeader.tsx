import { View, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SciRevLogo from './SciRevLogo';
import { Colors, Spacing } from '../constants/theme';

type Props = {
  showBack?: boolean;
  onBack?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
};

export default function LogoHeader({ showBack, onBack, rightIcon, onRightPress }: Props) {
  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable style={styles.iconBtn} onPress={onBack}>
          <Ionicons name="chevron-back" size={20} color={Colors.textSecondary} />
        </Pressable>
      ) : (
        <View style={styles.iconBtn} />
      )}

      <SciRevLogo size="sm" />

      {rightIcon ? (
        <Pressable style={styles.iconBtn} onPress={onRightPress}>
          <Ionicons name={rightIcon as any} size={20} color={Colors.textSecondary} />
        </Pressable>
      ) : (
        <View style={styles.iconBtn} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    height: 56,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
