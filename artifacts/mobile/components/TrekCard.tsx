import React from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Trek } from '@/constants/mockData';
import { Ionicons, Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: '#22C55E',
  Moderate: '#F59E0B',
  Hard: '#EF4444',
  Expert: '#7C3AED',
};

type Props = {
  trek: Trek;
  onPress?: () => void;
  compact?: boolean;
};

export function TrekCard({ trek, onPress, compact }: Props) {
  const colors = useColors();
  const diffColor = DIFFICULTY_COLORS[trek.difficulty];
  const spotsLeft = trek.maxParticipants - trek.participants;

  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.compact, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <Image source={{ uri: trek.coverImage }} style={styles.compactImg} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactName, { color: colors.foreground }]} numberOfLines={1}>{trek.name}</Text>
          <Text style={[styles.compactDest, { color: colors.mutedForeground }]} numberOfLines={1}>{trek.destination}</Text>
          <View style={styles.compactRow}>
            <View style={[styles.diffBadge, { backgroundColor: diffColor + '22' }]}>
              <Text style={[styles.diffText, { color: diffColor }]}>{trek.difficulty}</Text>
            </View>
            <Text style={[styles.compactDate, { color: colors.mutedForeground }]}>{trek.startDate}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card }]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
      activeOpacity={0.9}
    >
      <Image source={{ uri: trek.coverImage }} style={styles.cover} resizeMode="cover" />
      <View style={[styles.diffPill, { backgroundColor: diffColor }]}>
        <Text style={styles.diffPillText}>{trek.difficulty}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: colors.foreground }]}>{trek.name}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
              <Text style={[styles.destination, { color: colors.mutedForeground }]}>{trek.destination}</Text>
            </View>
          </View>
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={[styles.rating, { color: colors.foreground }]}>{trek.rating}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Feather name="calendar" size={13} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.mutedForeground }]}>{trek.startDate} – {trek.endDate}</Text>
          </View>
          <View style={styles.stat}>
            <Feather name="map" size={13} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.mutedForeground }]}>{trek.distance}</Text>
          </View>
          <View style={styles.stat}>
            <Feather name="trending-up" size={13} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.mutedForeground }]}>{trek.elevation}</Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.participantsRow}>
            <View style={styles.avatarStack}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={[styles.miniAvatar, { backgroundColor: colors.primary, marginLeft: i * -8 }]}>
                  <Ionicons name="person" size={10} color="#fff" />
                </View>
              ))}
            </View>
            <Text style={[styles.spotsText, { color: colors.mutedForeground }]}>
              {spotsLeft} spots left
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.joinBtn,
              { backgroundColor: trek.joined ? colors.secondary : colors.primary },
            ]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          >
            <Text style={[styles.joinText, { color: trek.joined ? colors.primary : '#fff' }]}>
              {trek.joined ? 'Joined' : 'Join Trek'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  cover: { width: '100%', height: 200 },
  diffPill: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  diffPillText: { color: '#fff', fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  content: { padding: 14 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  name: { fontFamily: 'Inter_700Bold', fontSize: 16, marginBottom: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  destination: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  statsRow: { flexDirection: 'row', gap: 14, marginBottom: 14 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  participantsRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  avatarStack: { flexDirection: 'row' },
  miniAvatar: {
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  spotsText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  joinBtn: {
    paddingHorizontal: 18, paddingVertical: 8,
    borderRadius: 20,
  },
  joinText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  compact: {
    flexDirection: 'row',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 10,
  },
  compactImg: { width: 80, height: 80 },
  compactContent: { flex: 1, padding: 10, justifyContent: 'center', gap: 4 },
  compactName: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  compactDest: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  compactRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  diffText: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  compactDate: { fontFamily: 'Inter_400Regular', fontSize: 11 },
});
