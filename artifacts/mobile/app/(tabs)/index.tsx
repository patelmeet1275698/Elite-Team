import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, Platform, ScrollView,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { StoryAvatar } from '@/components/StoryAvatar';
import { PostCard } from '@/components/PostCard';
import { MOCK_STORIES, MOCK_POSTS, Post } from '@/constants/mockData';
import { router } from 'expo-router';

const SELF_STORY = {
  id: 'self',
  userId: 'me',
  user: MOCK_STORIES[0].user, // placeholder
  hasViewed: false,
};

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

  function renderHeader() {
    return (
      <View style={[styles.headerWrapper, { paddingTop: topPad, backgroundColor: colors.background }]}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <Text style={[styles.logo, { color: colors.foreground }]}>Trekk Buddy</Text>
          <View style={styles.topIcons}>
            <TouchableOpacity onPress={() => router.push('/notifications')} style={styles.iconBtn}>
              <Ionicons name="heart-outline" size={26} color={colors.foreground} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/chat/')} style={styles.iconBtn}>
              <Feather name="send" size={24} color={colors.foreground} />
              <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesRow}
        >
          <StoryAvatar
            story={{ ...SELF_STORY, user: { ...MOCK_STORIES[0].user, username: 'Your Story' } }}
            isOwn
          />
          {MOCK_STORIES.map((s) => (
            <StoryAvatar key={s.id} story={s} />
          ))}
        </ScrollView>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={posts}
        keyExtractor={(p) => p.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onUserPress={() => router.push('/profile')}
            onCommentPress={() => {}}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerWrapper: {},
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  logo: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    letterSpacing: -0.5,
  },
  topIcons: { flexDirection: 'row', gap: 4 },
  iconBtn: { padding: 6, position: 'relative' },
  unreadDot: {
    position: 'absolute', top: 6, right: 6,
    width: 8, height: 8, borderRadius: 4,
    borderWidth: 1.5, borderColor: '#fff',
  },
  storiesRow: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 4,
  },
  divider: { height: StyleSheet.hairlineWidth },
});
