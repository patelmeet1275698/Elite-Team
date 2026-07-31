import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity,
  FlatList, Platform, Dimensions,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { BadgeChip } from '@/components/BadgeChip';
import { TrekCard } from '@/components/TrekCard';
import { MOCK_USERS, MOCK_POSTS, MOCK_TREKS } from '@/constants/mockData';
import { useAuth } from '@/context/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width: W } = Dimensions.get('window');
const IMG_SIZE = (W - 3) / 3;

const TABS = ['Posts', 'Treks', 'Saved', 'Badges'];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { currentUser, logout } = useAuth();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [activeTab, setActiveTab] = useState('Posts');

  const user = currentUser ?? MOCK_USERS[5];
  const myTreks = MOCK_TREKS.filter((t) => t.joined);

  const fmtNum = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header Bar */}
        <View style={[styles.topBar, { paddingTop: topPad + 4 }]}>
          <Text style={[styles.username, { color: colors.foreground }]}>@{user.username}</Text>
          <View style={styles.topActions}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="add-outline" size={26} color={colors.foreground} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={logout}>
              <Feather name="menu" size={24} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Avatar & Stats */}
        <View style={styles.profileTop}>
          <View style={styles.avatarWrapper}>
            <LinearGradient
              colors={['#4ADE80', '#2D9B6F', '#1A5C42']}
              style={styles.avatarGradient}
            >
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            </LinearGradient>
            <TouchableOpacity style={[styles.editAvatarBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="camera" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.statsRow}>
            {[
              { label: 'Posts', value: fmtNum(MOCK_POSTS.length) },
              { label: 'Followers', value: fmtNum(user.followers) },
              { label: 'Following', value: fmtNum(user.following) },
            ].map((s) => (
              <TouchableOpacity key={s.label} style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.foreground }]}>{s.value}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bio */}
        <View style={styles.bioSection}>
          <View style={styles.nameRow}>
            <Text style={[styles.displayName, { color: colors.foreground }]}>{user.name}</Text>
            {user.verified && (
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
            )}
          </View>
          <Text style={[styles.bio, { color: colors.mutedForeground }]}>{user.bio}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={colors.primary} />
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{user.location}</Text>
            <Ionicons name="map-outline" size={14} color={colors.primary} style={{ marginLeft: 12 }} />
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{user.treks} treks</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.editBtnText, { color: colors.foreground }]}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.editBtnText, { color: colors.foreground }]}>Share Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconActionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="person-add-outline" size={18} color={colors.foreground} />
          </TouchableOpacity>
        </View>

        {/* Badges row */}
        {user.badges.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badgesRow}
          >
            {user.badges.map((b) => (
              <BadgeChip key={b.id} badge={b} />
            ))}
          </ScrollView>
        )}

        {/* Tabs */}
        <View style={[styles.tabBar, { borderBottomColor: colors.border }]}>
          {TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, activeTab === t && { borderBottomColor: colors.foreground, borderBottomWidth: 1.5 }]}
              onPress={() => setActiveTab(t)}
            >
              {t === 'Posts' && <Ionicons name="grid-outline" size={22} color={activeTab === t ? colors.foreground : colors.mutedForeground} />}
              {t === 'Treks' && <Ionicons name="map-outline" size={22} color={activeTab === t ? colors.foreground : colors.mutedForeground} />}
              {t === 'Saved' && <Ionicons name="bookmark-outline" size={22} color={activeTab === t ? colors.foreground : colors.mutedForeground} />}
              {t === 'Badges' && <Ionicons name="trophy-outline" size={22} color={activeTab === t ? colors.foreground : colors.mutedForeground} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        {activeTab === 'Posts' && (
          <View style={styles.photoGrid}>
            {MOCK_POSTS.map((p, i) => (
              <TouchableOpacity key={p.id} activeOpacity={0.85}>
                <Image
                  source={{ uri: p.images[0] }}
                  style={[styles.gridImg, { marginRight: i % 3 !== 2 ? 1.5 : 0 }]}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'Treks' && (
          <View style={styles.treksList}>
            {myTreks.length > 0 ? myTreks.map((t) => (
              <TrekCard key={t.id} trek={t} compact />
            )) : (
              <View style={styles.emptyTab}>
                <Ionicons name="map-outline" size={48} color={colors.mutedForeground} />
                <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No treks yet</Text>
                <Text style={[styles.emptySubText, { color: colors.mutedForeground }]}>Join your first trek on the Explore tab</Text>
              </View>
            )}
          </View>
        )}

        {activeTab === 'Saved' && (
          <View style={styles.photoGrid}>
            {MOCK_POSTS.filter((p) => p.saved).map((p, i) => (
              <TouchableOpacity key={p.id} activeOpacity={0.85}>
                <Image
                  source={{ uri: p.images[0] }}
                  style={[styles.gridImg, { marginRight: i % 3 !== 2 ? 1.5 : 0 }]}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'Badges' && (
          <View style={styles.badgesGrid}>
            {user.badges.map((b) => (
              <View key={b.id} style={[styles.badgeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.badgeIconCircle, { backgroundColor: b.color + '22' }]}>
                  <Ionicons name={b.icon as any} size={32} color={b.color} />
                </View>
                <Text style={[styles.badgeName, { color: colors.foreground }]}>{b.name}</Text>
                <Text style={[styles.badgeDesc, { color: colors.mutedForeground }]}>Achievement</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingBottom: 8,
  },
  username: { fontFamily: 'Inter_700Bold', fontSize: 20 },
  topActions: { flexDirection: 'row', gap: 4 },
  iconBtn: { padding: 6 },
  profileTop: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, marginBottom: 12, gap: 20,
  },
  avatarWrapper: { position: 'relative' },
  avatarGradient: {
    width: 92, height: 92, borderRadius: 46,
    padding: 2.5, alignItems: 'center', justifyContent: 'center',
  },
  avatar: { width: 86, height: 86, borderRadius: 43 },
  editAvatarBtn: {
    position: 'absolute', bottom: 0, right: 0,
    width: 26, height: 26, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  statsRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center', gap: 2 },
  statValue: { fontFamily: 'Inter_700Bold', fontSize: 18 },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  bioSection: { paddingHorizontal: 16, marginBottom: 14, gap: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  displayName: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  bio: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 20 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  location: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  actionButtons: {
    flexDirection: 'row', paddingHorizontal: 16,
    gap: 8, marginBottom: 14,
  },
  editBtn: {
    flex: 1, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1,
  },
  editBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  iconActionBtn: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1,
  },
  badgesRow: { paddingHorizontal: 16, gap: 8, marginBottom: 14 },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 2,
  },
  tab: {
    flex: 1, alignItems: 'center', paddingVertical: 12,
    marginBottom: -StyleSheet.hairlineWidth,
  },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  gridImg: { width: IMG_SIZE, height: IMG_SIZE, marginBottom: 1.5 },
  treksList: { padding: 16 },
  emptyTab: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyText: { fontFamily: 'Inter_600SemiBold', fontSize: 18 },
  emptySubText: { fontFamily: 'Inter_400Regular', fontSize: 13, textAlign: 'center', paddingHorizontal: 30 },
  badgesGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    padding: 16, gap: 12,
  },
  badgeCard: {
    width: '45%', padding: 16, borderRadius: 16,
    alignItems: 'center', gap: 8, borderWidth: 1,
  },
  badgeIconCircle: {
    width: 64, height: 64, borderRadius: 32,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeName: { fontFamily: 'Inter_600SemiBold', fontSize: 14, textAlign: 'center' },
  badgeDesc: { fontFamily: 'Inter_400Regular', fontSize: 12 },
});
