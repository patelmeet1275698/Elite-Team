import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge } from '@/constants/mockData';

type Props = {
  badge: Badge;
  size?: 'sm' | 'md';
};

export function BadgeChip({ badge, size = 'md' }: Props) {
  const isSmall = size === 'sm';
  return (
    <View style={[styles.chip, { backgroundColor: badge.color + '22' }, isSmall && styles.chipSm]}>
      <Ionicons name={badge.icon as any} size={isSmall ? 11 : 13} color={badge.color} />
      {!isSmall && <Text style={[styles.text, { color: badge.color }]}>{badge.name}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  chipSm: {
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  text: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
});
