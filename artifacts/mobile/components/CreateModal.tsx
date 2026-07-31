import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal,
  Pressable, Dimensions,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type Props = {
  visible: boolean;
  onClose: () => void;
};

const OPTIONS = [
  { id: 'post', label: 'Post Photo', icon: 'image-outline' as const, color: '#3B82F6', iconLib: 'ionicons' },
  { id: 'reel', label: 'Create Reel', icon: 'videocam-outline' as const, color: '#8B5CF6', iconLib: 'ionicons' },
  { id: 'trek', label: 'Create Trek', icon: 'map-outline' as const, color: '#2D9B6F', iconLib: 'ionicons' },
  { id: 'story', label: 'Add Story', icon: 'add-circle-outline' as const, color: '#F59E0B', iconLib: 'ionicons' },
];

export function CreateModal({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(0.9);

  React.useEffect(() => {
    if (visible) scale.value = withSpring(1, { damping: 14 });
    else scale.value = 0.9;
  }, [visible]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function handleOption(id: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onClose();
    if (id === 'trek') router.push('/create');
    else router.push('/create');
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[styles.sheet, animStyle, { backgroundColor: colors.card, paddingBottom: insets.bottom + 20 }]}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />
          <Text style={[styles.title, { color: colors.foreground }]}>Create</Text>
          <View style={styles.grid}>
            {OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[styles.option, { backgroundColor: opt.color + '18' }]}
                onPress={() => handleOption(opt.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconCircle, { backgroundColor: opt.color + '28' }]}>
                  <Ionicons name={opt.icon} size={28} color={opt.color} />
                </View>
                <Text style={[styles.optionLabel, { color: colors.foreground }]}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 18,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  option: {
    width: '47%',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
});
