import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity,
  Platform, Dimensions,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { MOCK_TREKS, MOCK_EXPENSES, MOCK_GEAR } from '@/constants/mockData';
import { GearCard } from '@/components/GearCard';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const { width: W } = Dimensions.get('window');
const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: '#22C55E', Moderate: '#F59E0B', Hard: '#EF4444', Expert: '#7C3AED',
};

const TREK_TABS = ['Overview', 'Gear', 'Expenses', 'Chat'];

export default function TrekDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;
  const [activeTab, setActiveTab] = useState('Overview');
  const [joined, setJoined] = useState(false);

  const trek = MOCK_TREKS.find((t) => t.id === id) ?? MOCK_TREKS[0];
  const diffColor = DIFFICULTY_COLORS[trek.difficulty];
  const expenses = MOCK_EXPENSES.filter((e) => e.trekId === id || e.trekId === 't1');
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const myShare = Math.round(total / 4);

  function handleJoin() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setJoined((p) => !p);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Hero */}
      <View style={styles.heroWrapper}>
        <Image source={{ uri: trek.coverImage }} style={[styles.hero, { height: 280 + topPad }]} resizeMode="cover" />
        <LinearGradient
          colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.7)']}
          style={StyleSheet.absoluteFill}
        />
        <TouchableOpacity
          style={[styles.backBtn, { top: topPad + 8 }]}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.shareBtn, { top: topPad + 8 }]}>
          <Feather name="share" size={20} color="#fff" />
        </TouchableOpacity>

        {/* Difficulty badge */}
        <View style={[styles.diffBadge, { backgroundColor: diffColor, top: topPad + 8, left: W / 2 - 40 }]}>
          <Text style={styles.diffText}>{trek.difficulty}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {/* Tab bar */}
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.tabRow, { borderBottomColor: colors.border }]}
        >
          {TREK_TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, activeTab === t && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
              onPress={() => setActiveTab(t)}
            >
              <Text style={[styles.tabText, { color: activeTab === t ? colors.primary : colors.mutedForeground }]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          {/* Trek name & organizer */}
          <View style={styles.trekHeader}>
            <Text style={[styles.trekName, { color: colors.foreground }]}>{trek.name}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color={colors.primary} />
              <Text style={[styles.trekDest, { color: colors.mutedForeground }]}>{trek.destination}</Text>
            </View>

            {/* Stats */}
            <View style={styles.statsGrid}>
              {[
                { icon: 'calendar-outline', label: 'Dates', value: `${trek.startDate} – ${trek.endDate}` },
                { icon: 'map-outline', label: 'Distance', value: trek.distance },
                { icon: 'trending-up-outline', label: 'Elevation', value: trek.elevation },
                { icon: 'people-outline', label: 'Spots', value: `${trek.maxParticipants - trek.participants} left` },
              ].map((s) => (
                <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Ionicons name={s.icon as any} size={20} color={colors.primary} />
                  <Text style={[styles.statValue, { color: colors.foreground }]}>{s.value}</Text>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {activeTab === 'Overview' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About this Trek</Text>
              <Text style={[styles.description, { color: colors.mutedForeground }]}>{trek.description}</Text>

              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Organized by</Text>
              <View style={[styles.organizerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Image source={{ uri: trek.organizer.avatar }} style={styles.orgAvatar} />
                <View style={styles.orgInfo}>
                  <Text style={[styles.orgName, { color: colors.foreground }]}>{trek.organizer.name}</Text>
                  <Text style={[styles.orgSub, { color: colors.mutedForeground }]}>@{trek.organizer.username} · {trek.organizer.treks} treks</Text>
                </View>
                <TouchableOpacity style={[styles.followBtn, { backgroundColor: colors.primary }]}>
                  <Text style={styles.followText}>Follow</Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Tags</Text>
              <View style={styles.tagsRow}>
                {trek.tags.map((tag) => (
                  <View key={tag} style={[styles.tag, { backgroundColor: colors.secondary }]}>
                    <Text style={[styles.tagText, { color: colors.primary }]}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'Gear' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Rent Gear</Text>
              <Text style={[styles.subText, { color: colors.mutedForeground }]}>Gear available near your trek location</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.gearRow}>
                {MOCK_GEAR.map((g) => <GearCard key={g.id} item={g} />)}
              </ScrollView>
            </View>
          )}

          {activeTab === 'Expenses' && (
            <View style={styles.section}>
              <View style={[styles.expenseSummary, { backgroundColor: colors.primary + '18', borderColor: colors.primary + '30' }]}>
                <Text style={[styles.expTotal, { color: colors.foreground }]}>₹{total.toLocaleString()}</Text>
                <Text style={[styles.expLabel, { color: colors.mutedForeground }]}>Total expenses</Text>
                <Text style={[styles.expShare, { color: colors.primary }]}>Your share: ₹{myShare.toLocaleString()}</Text>
              </View>
              {expenses.map((e) => (
                <View key={e.id} style={[styles.expenseRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={[styles.expIconBox, { backgroundColor: colors.primary + '20' }]}>
                    <Ionicons name="receipt-outline" size={20} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.expDesc, { color: colors.foreground }]}>{e.description}</Text>
                    <Text style={[styles.expPaidBy, { color: colors.mutedForeground }]}>Paid by {e.paidByUser.name}</Text>
                  </View>
                  <Text style={[styles.expAmount, { color: colors.foreground }]}>₹{e.amount.toLocaleString()}</Text>
                </View>
              ))}
              <TouchableOpacity style={[styles.addExpenseBtn, { borderColor: colors.border }]}>
                <Ionicons name="add" size={20} color={colors.primary} />
                <Text style={[styles.addExpenseText, { color: colors.primary }]}>Add Expense</Text>
              </TouchableOpacity>
            </View>
          )}

          {activeTab === 'Chat' && (
            <View style={styles.section}>
              <TouchableOpacity
                style={[styles.openChatBtn, { backgroundColor: colors.primary }]}
                onPress={() => router.push('/chat/c1')}
              >
                <Ionicons name="chatbubbles" size={22} color="#fff" />
                <Text style={styles.openChatText}>Open Trek Chat</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Join Button */}
      <View style={[styles.joinBar, { backgroundColor: colors.background, paddingBottom: botPad + 16, borderTopColor: colors.border }]}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color="#F59E0B" />
          <Text style={[styles.rating, { color: colors.foreground }]}>{trek.rating} rating</Text>
        </View>
        <TouchableOpacity style={[styles.joinBtn, { backgroundColor: joined ? colors.secondary : colors.primary }]} onPress={handleJoin}>
          <Text style={[styles.joinText, { color: joined ? colors.primary : '#fff' }]}>
            {joined ? 'Leave Trek' : 'Join Trek'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroWrapper: { position: 'relative' },
  hero: { width: W },
  backBtn: {
    position: 'absolute', left: 16,
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  shareBtn: {
    position: 'absolute', right: 16,
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  diffBadge: {
    position: 'absolute',
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20,
  },
  diffText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  contentContainer: { flex: 1, marginTop: -20, borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' },
  tabRow: {
    flexDirection: 'row', paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'transparent',
  },
  tab: { paddingVertical: 14, paddingHorizontal: 16, marginBottom: -StyleSheet.hairlineWidth },
  tabText: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  trekHeader: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  trekName: { fontFamily: 'Inter_700Bold', fontSize: 24, marginBottom: 6 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 16 },
  trekDest: { fontFamily: 'Inter_400Regular', fontSize: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statCard: {
    width: '47%', padding: 12, borderRadius: 14,
    alignItems: 'center', gap: 4, borderWidth: 1,
  },
  statValue: { fontFamily: 'Inter_700Bold', fontSize: 14, textAlign: 'center' },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: 11 },
  section: { paddingHorizontal: 20, paddingVertical: 8 },
  sectionTitle: { fontFamily: 'Inter_700Bold', fontSize: 17, marginBottom: 10, marginTop: 12 },
  description: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 22, marginBottom: 8 },
  organizerCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderRadius: 16, borderWidth: 1, gap: 10,
  },
  orgAvatar: { width: 46, height: 46, borderRadius: 23 },
  orgInfo: { flex: 1 },
  orgName: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  orgSub: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  followBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 14 },
  followText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16 },
  tagText: { fontFamily: 'Inter_500Medium', fontSize: 13 },
  subText: { fontFamily: 'Inter_400Regular', fontSize: 13, marginBottom: 12 },
  gearRow: { paddingLeft: 0, paddingRight: 8 },
  expenseSummary: {
    padding: 20, borderRadius: 16, alignItems: 'center',
    borderWidth: 1, marginBottom: 16, gap: 4,
  },
  expTotal: { fontFamily: 'Inter_700Bold', fontSize: 32 },
  expLabel: { fontFamily: 'Inter_400Regular', fontSize: 13 },
  expShare: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  expenseRow: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderRadius: 14, borderWidth: 1,
    marginBottom: 10, gap: 12,
  },
  expIconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  expDesc: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  expPaidBy: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
  expAmount: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  addExpenseBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 14, borderRadius: 14,
    borderWidth: 1.5, borderStyle: 'dashed', marginTop: 4,
  },
  addExpenseText: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  openChatBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, paddingVertical: 16, borderRadius: 16, marginTop: 12,
  },
  openChatText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 16 },
  joinBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 16,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  joinBtn: { flex: 1, paddingVertical: 15, borderRadius: 16, alignItems: 'center' },
  joinText: { fontFamily: 'Inter_700Bold', fontSize: 16 },
});
