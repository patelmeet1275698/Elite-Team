import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Post } from '@/constants/mockData';
import { Ionicons, Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withSequence,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type Props = {
  post: Post;
  onUserPress?: () => void;
  onCommentPress?: () => void;
};

export function PostCard({ post, onUserPress, onCommentPress }: Props) {
  const colors = useColors();
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likes);

  const heartScale = useSharedValue(1);
  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: heartScale.value }] }));

  function handleLike() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    heartScale.value = withSequence(withSpring(1.4), withSpring(1));
    setLiked((prev) => {
      setLikeCount((c) => prev ? c - 1 : c + 1);
      return !prev;
    });
  }

  function handleSave() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSaved((prev) => !prev);
  }

  const fmtNum = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <TouchableOpacity style={styles.header} onPress={onUserPress} activeOpacity={0.8}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.username, { color: colors.foreground }]}>{post.user.username}</Text>
            {post.user.verified && (
              <Ionicons name="checkmark-circle" size={14} color={colors.primary} style={{ marginLeft: 3 }} />
            )}
          </View>
          {post.location ? (
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{post.location}</Text>
          ) : null}
        </View>
        <Feather name="more-horizontal" size={20} color={colors.mutedForeground} />
      </TouchableOpacity>

      {/* Image */}
      <Image
        source={{ uri: post.images[0] }}
        style={[styles.postImage, { width: SCREEN_WIDTH }]}
        resizeMode="cover"
      />

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={handleLike} activeOpacity={0.8} style={styles.actionBtn}>
            <Animated.View style={heartStyle}>
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={26}
                color={liked ? '#EF4444' : colors.foreground}
              />
            </Animated.View>
          </TouchableOpacity>
          <TouchableOpacity onPress={onCommentPress} activeOpacity={0.8} style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8} style={styles.actionBtn}>
            <Feather name="send" size={23} color={colors.foreground} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={handleSave} activeOpacity={0.8}>
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={25}
            color={colors.foreground}
          />
        </TouchableOpacity>
      </View>

      {/* Likes */}
      <View style={styles.textArea}>
        <Text style={[styles.likes, { color: colors.foreground }]}>{fmtNum(likeCount)} likes</Text>
        <View style={styles.captionRow}>
          <Text style={[styles.captionUser, { color: colors.foreground }]}>{post.user.username}</Text>
          <Text style={[styles.caption, { color: colors.foreground }]} numberOfLines={2}>
            {' '}{post.caption}
          </Text>
        </View>
        <TouchableOpacity onPress={onCommentPress}>
          <Text style={[styles.commentCount, { color: colors.mutedForeground }]}>
            View all {post.comments} comments
          </Text>
        </TouchableOpacity>
        <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>{post.timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 8 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  userInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  username: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  location: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 1 },
  postImage: { height: 380 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 4,
  },
  leftActions: { flexDirection: 'row', gap: 4 },
  actionBtn: { padding: 4 },
  textArea: { paddingHorizontal: 14, paddingBottom: 12, gap: 3 },
  likes: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  captionRow: { flexDirection: 'row', flexWrap: 'wrap' },
  captionUser: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  caption: { fontFamily: 'Inter_400Regular', fontSize: 13, flex: 1 },
  commentCount: { fontFamily: 'Inter_400Regular', fontSize: 13 },
  timestamp: { fontFamily: 'Inter_400Regular', fontSize: 10 },
});
