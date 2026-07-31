import React from 'react';
import {
  View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Platform,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { MOCK_USERS } from '@/constants/mockData';

type Notif = {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'trek' | 'mention';
  user: typeof MOCK_USERS[0];
  text: string;
  time: string;
  read: boolean;
  avatar?: string;
};

const NOTIFS: Notif[] = [
  { id: 'n1', type: 'like', user: MOCK_USERS[0], text: 'liked your post', time: '2m', read: false },
  { id: 'n2', type: 'comment', user: MOCK_USERS[1], text: 'commented: "Stunning shot!"', time: '15m', read: false },
  { id: 'n3', type: 'follow', user: MOCK_USERS[2], text: 'started following you', time: '1h', read: false },
  { id: 'n4', type: 'trek', user: MOCK_USERS[3], text: 'invited you to join Chadar Trek 2025', time: '3h', read: true },
  { id: 'n5', type: 'like', user: MOCK_USERS[4], text: 'liked your post', time: '5h', read: true },
  { id: 'n6', type: 'mention', user: MOCK_USERS[1], text: 'mentioned you in a comment', time: '8h', read: true },
  { id: 'n7', type: 'trek', user: MOCK_USERS[0], text: 'Your Roopkund trek application was approved!', time: '1d', read: true },
];

const ICON_MAP = {
  like: { name: 'heart' as const, color: '#EF4444' },
  comment: { name: 'chatbubble' as const, color: '#3B82F6' },
  follow: { name: 'person-add' as const, color: '#8B5CF6' },
  trek: { name: 'map' as const, color: '#2D9B6F' },
  mention: { name: 'at' as const, color: '#F59E0B' },
};

export default function NotificationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 4, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.foreground }]}>Notifications</Text>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="checkmark-done-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={NOTIFS}
        keyExtractor={(n) => n.id}
        renderItem={({ item }) => {
          const icon = ICON_MAP[item.type];
          return (
            <TouchableOpacity
              style={[
                styles.notifRow,
                { backgroundColor: item.read ? colors.background : colors.primary + '0C', borderBottomColor: colors.border },
              ]}
              activeOpacity={0.7}
            >
              <View style={styles.avatarWrapper}>
                <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
                <View style={[styles.iconBadge, { backgroundColor: icon.color }]}>
                  <Ionicons name={icon.name} size={10} color="#fff" />
                </View>
              </View>
              <View style={styles.textCol}>
                <Text style={{ color: colors.foreground, fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 }}>
                  <Text style={{ fontFamily: 'Inter_600SemiBold' }}>{item.user.name}</Text>
                  {' '}{item.text}
                </Text>
                <Text style={[styles.timeText, { color: colors.mutedForeground }]}>{item.time}</Text>
              </View>
              {!item.read && (
                <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={{ paddingBottom: 40 }}
        ItemSeparatorComponent={() => null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth, gap: 12,
  },
  backBtn: { padding: 4 },
  title: { flex: 1, fontFamily: 'Inter_700Bold', fontSize: 20 },
  notifRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth, gap: 12,
  },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  iconBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  textCol: { flex: 1, gap: 2 },
  timeText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
});
