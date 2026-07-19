import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../theme/theme';

export default function CategoryChip({ label, color, onPress, selected }) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        { backgroundColor: selected ? color : colors.surfaceMuted },
        selected && styles.selectedShadow,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.label,
        { color: selected ? colors.text : colors.textMuted }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md + 2,
    borderRadius: radius.pill,
    marginRight: spacing.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedShadow: {
    borderColor: colors.primaryLight + '20',
    ...shadows.light,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
});

