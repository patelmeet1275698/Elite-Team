import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Platform,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { ChatItem } from '@/components/ChatItem';
import { MOCK_CHATS } from '@/constants/mockData';
import { router } from 'expo-router';

export default function ChatScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [search, setSearch] = useState('');

  const filtered = MOCK_CHATS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalUnread = MOCK_CHATS.reduce((sum, c) => sum + c.unread, 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10 }]}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.foreground }]}>Messages</Text>
          {totalUnread > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>{totalUnread}</Text>
            </View>
          )}
          <TouchableOpacity style={styles.editBtn}>
            <Feather name="edit" size={22} color={colors.foreground} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search conversations..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Trek groups hint */}
      <View style={[styles.hintBanner, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '30' }]}>
        <Ionicons name="map-outline" size={16} color={colors.primary} />
        <Text style={[styles.hintText, { color: colors.primary }]}>
          Trek group chats are automatically created when you join a trek
        </Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <ChatItem
            chat={item}
            onPress={() => router.push(`/chat/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={52} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No conversations yet</Text>
            <Text style={[styles.emptySubText, { color: colors.mutedForeground }]}>
              Join a trek to connect with trekkers
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 8 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 28, flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  badgeText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  editBtn: { padding: 4 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 12, borderWidth: 1,
    paddingHorizontal: 12, height: 44, gap: 8,
  },
  searchInput: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15 },
  hintBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    marginHorizontal: 16, marginBottom: 8,
    paddingHorizontal: 12, paddingVertical: 10,
    borderRadius: 12, borderWidth: 1,
  },
  hintText: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 16 },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyText: { fontFamily: 'Inter_600SemiBold', fontSize: 18 },
  emptySubText: { fontFamily: 'Inter_400Regular', fontSize: 14, textAlign: 'center', paddingHorizontal: 40 },
});
