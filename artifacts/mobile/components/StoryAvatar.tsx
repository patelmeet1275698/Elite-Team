import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Story } from '@/constants/mockData';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  story: Story;
  isOwn?: boolean;
  onPress?: () => void;
};

export function StoryAvatar({ story, isOwn, onPress }: Props) {
  const colors = useColors();
  const name = isOwn ? 'Your Story' : story.user.name.split(' ')[0];

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      {story.hasViewed ? (
        <View style={[styles.ring, { borderColor: colors.border }]}>
          <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
        </View>
      ) : (
        <LinearGradient
          colors={['#4ADE80', '#2D9B6F', '#1A5C42']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientRing}
        >
          <View style={[styles.innerRing, { backgroundColor: colors.background }]}>
            <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
          </View>
        </LinearGradient>
      )}
      {isOwn && (
        <View style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <Text style={styles.plus}>+</Text>
        </View>
      )}
      <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 68,
    gap: 4,
  },
  ring: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700' as const,
    lineHeight: 18,
  },
  name: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    textAlign: 'center',
    width: 64,
  },
});
