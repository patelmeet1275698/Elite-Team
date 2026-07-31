import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, FlatList, Platform, Image,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { TrekCard } from '@/components/TrekCard';
import { GearCard } from '@/components/GearCard';
import { MOCK_TREKS, MOCK_GEAR, NEARBY_TREKKERS } from '@/constants/mockData';
import { router } from 'expo-router';

const CATEGORIES = ['All', 'Himalayan', 'Forest', 'Desert', 'Coastal', 'Winter'];
const FILTER_TABS = ['Treks', 'Gear', 'Nearby'];

export default function ExploreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [tab, setTab] = useState('Treks');

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: topPad + 10 }]}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Explore</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            Discover treks, gear & adventurers
          </Text>

          {/* Search */}
          <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="search" size={18} color={colors.mutedForeground} />
            <TextInput
              style={[styles.searchInput, { color: colors.foreground }]}
              placeholder="Search treks, destinations..."
              placeholderTextColor={colors.mutedForeground}
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={18} color={colors.mutedForeground} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTER_TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.filterTab,
                tab === t
                  ? { backgroundColor: colors.primary }
                  : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
              ]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.filterText, { color: tab === t ? '#fff' : colors.mutedForeground }]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {tab === 'Treks' && (
          <>
            {/* Categories */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesRow}
            >
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.catChip,
                    category === c
                      ? { backgroundColor: colors.secondary }
                      : { backgroundColor: colors.card },
                  ]}
                  onPress={() => setCategory(c)}
                >
                  <Text style={[
                    styles.catText,
                    { color: category === c ? colors.primary : colors.mutedForeground },
                  ]}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Trek Cards */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Upcoming Treks</Text>
              {MOCK_TREKS.map((t) => (
                <TrekCard
                  key={t.id}
                  trek={t}
                  onPress={() => router.push(`/trek/${t.id}`)}
                />
              ))}
            </View>
          </>
        )}

        {tab === 'Gear' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Gear for Rent</Text>
            <FlatList
              horizontal
              data={MOCK_GEAR}
              keyExtractor={(g) => g.id}
              renderItem={({ item }) => <GearCard item={item} />}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              scrollEnabled={false}
            />
          </View>
        )}

        {tab === 'Nearby' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Trekkers Nearby</Text>
            {NEARBY_TREKKERS.map((n) => (
              <TouchableOpacity
                key={n.id}
                style={[styles.nearbyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                activeOpacity={0.8}
              >
                <Image source={{ uri: n.user.avatar }} style={styles.nearbyAvatar} />
                <View style={styles.nearbyInfo}>
                  <Text style={[styles.nearbyName, { color: colors.foreground }]}>{n.user.name}</Text>
                  <Text style={[styles.nearbySub, { color: colors.mutedForeground }]}>{n.status}</Text>
                </View>
                <View style={styles.distanceBox}>
                  <Ionicons name="navigate" size={12} color={colors.primary} />
                  <Text style={[styles.distanceText, { color: colors.primary }]}>{n.distance}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 12 },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: 28, marginBottom: 4 },
  headerSub: { fontFamily: 'Inter_400Regular', fontSize: 14, marginBottom: 14 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, borderWidth: 1,
    paddingHorizontal: 14, height: 48, gap: 10,
  },
  searchInput: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15 },
  filterRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  filterTab: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20 },
  filterText: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  categoriesRow: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  catChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  catText: { fontFamily: 'Inter_500Medium', fontSize: 13 },
  section: { paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontFamily: 'Inter_700Bold', fontSize: 18, marginBottom: 14 },
  nearbyCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderRadius: 16, borderWidth: 1,
    marginBottom: 10, gap: 12,
  },
  nearbyAvatar: { width: 52, height: 52, borderRadius: 26 },
  nearbyInfo: { flex: 1 },
  nearbyName: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  nearbySub: { fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 2 },
  distanceBox: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  distanceText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
});
