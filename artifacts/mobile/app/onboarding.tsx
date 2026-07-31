import React, { useRef, useState } from 'react';
import {
  View, Text, Dimensions, FlatList, TouchableOpacity, StyleSheet, Image, Platform,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const { width: W, height: H } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Find Your Trek Tribe',
    subtitle: 'Connect with adventurers near you. Plan treks, share stories, and make lifelong memories on the trail.',
    icon: 'people' as const,
    gradient: ['#0D2B1E', '#1A5C42', '#2D9B6F'],
    accent: '#4ADE80',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
  },
  {
    id: '2',
    title: 'Discover Epic Trails',
    subtitle: 'Explore curated treks from Himalayan giants to coastal trails. Real reviews from real trekkers.',
    icon: 'map' as const,
    gradient: ['#0D1F2B', '#1A4A5C', '#2D7A9B'],
    accent: '#60A5FA',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    id: '3',
    title: 'Gear Up & Split Costs',
    subtitle: 'Rent premium gear from local trekkers. Split expedition costs effortlessly with your crew.',
    icon: 'bag' as const,
    gradient: ['#1F1A0D', '#4A3A1A', '#9B7A2D'],
    accent: '#FBBF24',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
];

export default function OnboardingScreen() {
  const colors = useColors();
  const { completeOnboarding } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeIdx, setActiveIdx] = useState(0);
  const flatRef = useRef<FlatList>(null);
  const isLast = activeIdx === SLIDES.length - 1;
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isLast) {
      completeOnboarding();
    } else {
      flatRef.current?.scrollToIndex({ index: activeIdx + 1 });
      setActiveIdx((p) => p + 1);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: '#080E0B' }]}>
      <FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => (
          <View style={{ width: W, height: H }}>
            <Image source={{ uri: item.image }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(8,14,11,0.7)', 'rgba(8,14,11,0.98)']}
              locations={[0.3, 0.6, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={[styles.slideContent, { paddingTop: topPad + 40, paddingBottom: botPad + 120 }]}>
              <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                <View style={[styles.iconBg, { backgroundColor: item.accent + '22' }]}>
                  <Ionicons name={item.icon} size={32} color={item.accent} />
                </View>
                <Text style={styles.slideTitle}>{item.title}</Text>
                <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
              </View>
            </View>
          </View>
        )}
      />

      {/* Dots */}
      <View style={[styles.dotsRow, { bottom: botPad + 110 }]}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: i === activeIdx ? '#4ADE80' : 'rgba(255,255,255,0.3)' },
              i === activeIdx && { width: 24 },
            ]}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={[styles.btnContainer, { bottom: botPad + 30 }]}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <LinearGradient colors={['#2D9B6F', '#1A5C42']} style={styles.gradBtn}>
            <Text style={styles.primaryBtnText}>{isLast ? 'Get Started' : 'Next'}</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
        {!isLast && (
          <TouchableOpacity onPress={completeOnboarding} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  slideContent: { flex: 1, paddingHorizontal: 28 },
  iconBg: {
    width: 64, height: 64, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 20,
  },
  slideTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 34,
    color: '#fff',
    marginBottom: 14,
    lineHeight: 42,
  },
  slideSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 24,
  },
  dotsRow: {
    position: 'absolute',
    left: 0, right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: { height: 4, width: 8, borderRadius: 2 },
  btnContainer: {
    position: 'absolute',
    left: 28, right: 28,
    gap: 12,
  },
  primaryBtn: { borderRadius: 16, overflow: 'hidden' },
  gradBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  primaryBtnText: { fontFamily: 'Inter_700Bold', fontSize: 16, color: '#fff' },
  skipBtn: { alignItems: 'center', paddingVertical: 4 },
  skipText: { fontFamily: 'Inter_500Medium', fontSize: 15, color: 'rgba(255,255,255,0.5)' },
});
