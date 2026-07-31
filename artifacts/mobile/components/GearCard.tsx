import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { GearItem } from '@/constants/mockData';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  item: GearItem;
  onPress?: () => void;
};

export function GearCard({ item, onPress }: Props) {
  const colors = useColors();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      {!item.available && (
        <View style={styles.unavailableOverlay}>
          <Text style={styles.unavailableText}>Rented Out</Text>
        </View>
      )}
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={2}>{item.name}</Text>
        <Text style={[styles.category, { color: colors.primary }]}>{item.category}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color="#F59E0B" />
          <Text style={[styles.rating, { color: colors.foreground }]}>{item.rating}</Text>
          <Text style={[styles.reviews, { color: colors.mutedForeground }]}>({item.reviews})</Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: colors.primary }]}>₹{item.pricePerDay}/day</Text>
          <TouchableOpacity
            style={[
              styles.rentBtn,
              { backgroundColor: item.available ? colors.primary : colors.border },
            ]}
            disabled={!item.available}
          >
            <Text style={[styles.rentText, { color: item.available ? '#fff' : colors.mutedForeground }]}>
              {item.available ? 'Rent' : 'Unavailable'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    marginRight: 12,
  },
  image: { width: '100%', height: 140 },
  unavailableOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unavailableText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  content: { padding: 10, gap: 5 },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 13, lineHeight: 18 },
  category: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  reviews: { fontFamily: 'Inter_400Regular', fontSize: 11 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  price: { fontFamily: 'Inter_700Bold', fontSize: 13 },
  rentBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  rentText: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
});
