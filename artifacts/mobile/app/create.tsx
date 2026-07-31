import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, Platform,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

const CREATE_TYPES = [
  { id: 'post', label: 'Post', icon: 'image-outline' as const, color: '#3B82F6' },
  { id: 'reel', label: 'Reel', icon: 'videocam-outline' as const, color: '#8B5CF6' },
  { id: 'trek', label: 'Trek', icon: 'map-outline' as const, color: '#2D9B6F' },
  { id: 'story', label: 'Story', icon: 'time-outline' as const, color: '#F59E0B' },
];

const DIFFICULTIES = ['Easy', 'Moderate', 'Hard', 'Expert'];

export default function CreateScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;
  const [type, setType] = useState('trek');
  const [trekName, setTrekName] = useState('');
  const [destination, setDestination] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState('Moderate');
  const [maxParticipants, setMaxParticipants] = useState('10');

  function handlePost() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 4, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={26} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Create</Text>
        <TouchableOpacity
          style={[styles.shareBtn, { backgroundColor: colors.primary }]}
          onPress={handlePost}
        >
          <Text style={styles.shareBtnText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Type selector */}
      <View style={styles.typeRow}>
        {CREATE_TYPES.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={[
              styles.typeBtn,
              { backgroundColor: type === t.id ? t.color + '25' : colors.card, borderColor: type === t.id ? t.color : colors.border },
            ]}
            onPress={() => setType(t.id)}
          >
            <Ionicons name={t.icon} size={22} color={type === t.id ? t.color : colors.mutedForeground} />
            <Text style={[styles.typeBtnText, { color: type === t.id ? t.color : colors.mutedForeground }]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={[styles.form, { paddingBottom: botPad + 20 }]} keyboardShouldPersistTaps="handled">
        {type === 'trek' ? (
          <>
            {/* Media placeholder */}
            <TouchableOpacity style={[styles.mediaPicker, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="image-outline" size={36} color={colors.mutedForeground} />
              <Text style={[styles.mediaPickerText, { color: colors.mutedForeground }]}>Add Cover Photo</Text>
            </TouchableOpacity>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>Trek Name</Text>
              <TextInput
                style={[styles.textInput, { color: colors.foreground, backgroundColor: colors.card, borderColor: colors.border }]}
                placeholder="e.g. Roopkund Summit"
                placeholderTextColor={colors.mutedForeground}
                value={trekName}
                onChangeText={setTrekName}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>Destination</Text>
              <View style={[styles.inputWithIcon, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="location-outline" size={18} color={colors.mutedForeground} />
                <TextInput
                  style={[styles.inputInner, { color: colors.foreground }]}
                  placeholder="Search location..."
                  placeholderTextColor={colors.mutedForeground}
                  value={destination}
                  onChangeText={setDestination}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>Difficulty</Text>
              <View style={styles.diffRow}>
                {DIFFICULTIES.map((d) => {
                  const cols: Record<string, string> = { Easy: '#22C55E', Moderate: '#F59E0B', Hard: '#EF4444', Expert: '#7C3AED' };
                  const isActive = difficulty === d;
                  return (
                    <TouchableOpacity
                      key={d}
                      style={[styles.diffChip, {
                        backgroundColor: isActive ? cols[d] + '25' : colors.card,
                        borderColor: isActive ? cols[d] : colors.border,
                      }]}
                      onPress={() => setDifficulty(d)}
                    >
                      <Text style={[styles.diffChipText, { color: isActive ? cols[d] : colors.mutedForeground }]}>{d}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.twoCol}>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.foreground }]}>Start Date</Text>
                <TouchableOpacity style={[styles.textInput, styles.dateBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Feather name="calendar" size={16} color={colors.mutedForeground} />
                  <Text style={[styles.dateText, { color: colors.mutedForeground }]}>Select date</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.foreground }]}>Max Group</Text>
                <TextInput
                  style={[styles.textInput, { color: colors.foreground, backgroundColor: colors.card, borderColor: colors.border }]}
                  placeholder="10"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="number-pad"
                  value={maxParticipants}
                  onChangeText={setMaxParticipants}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>Description</Text>
              <TextInput
                style={[styles.textArea, { color: colors.foreground, backgroundColor: colors.card, borderColor: colors.border }]}
                placeholder="Describe the trek experience..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={4}
                value={description}
                onChangeText={setDescription}
              />
            </View>
          </>
        ) : (
          <>
            <TouchableOpacity style={[styles.mediaPicker, { backgroundColor: colors.card, borderColor: colors.border, height: 300 }]}>
              <LinearGradient colors={[colors.primary + '20', colors.primary + '08']} style={StyleSheet.absoluteFill} />
              <Ionicons name={type === 'reel' ? 'videocam-outline' : 'image-outline'} size={52} color={colors.primary} />
              <Text style={[styles.mediaPickerText, { color: colors.mutedForeground }]}>
                Tap to {type === 'reel' ? 'record video' : 'add photos'}
              </Text>
              <Text style={[styles.mediaPickerSub, { color: colors.mutedForeground }]}>
                Or choose from gallery
              </Text>
            </TouchableOpacity>

            <View style={[styles.captionBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TextInput
                style={[styles.captionInput, { color: colors.foreground }]}
                placeholder="Write a caption... #Trekking #Mountains"
                placeholderTextColor={colors.mutedForeground}
                multiline
              />
            </View>

            <View style={[styles.locationRow2, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="location-outline" size={20} color={colors.primary} />
              <TextInput
                style={[styles.locationInput, { color: colors.foreground }]}
                placeholder="Add location..."
                placeholderTextColor={colors.mutedForeground}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  closeBtn: { padding: 4 },
  headerTitle: { flex: 1, fontFamily: 'Inter_700Bold', fontSize: 18, textAlign: 'center' },
  shareBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  shareBtnText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  typeRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14, gap: 8 },
  typeBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 10, borderRadius: 14, borderWidth: 1,
  },
  typeBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  form: { paddingHorizontal: 16, gap: 16, paddingTop: 8 },
  mediaPicker: {
    height: 200, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed',
    alignItems: 'center', justifyContent: 'center', gap: 10, overflow: 'hidden',
  },
  mediaPickerText: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  mediaPickerSub: { fontFamily: 'Inter_400Regular', fontSize: 13 },
  field: { gap: 8 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  textInput: {
    height: 48, borderRadius: 12, borderWidth: 1,
    paddingHorizontal: 14, fontFamily: 'Inter_400Regular', fontSize: 15,
  },
  inputWithIcon: {
    flexDirection: 'row', alignItems: 'center',
    height: 48, borderRadius: 12, borderWidth: 1,
    paddingHorizontal: 14, gap: 10,
  },
  inputInner: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15 },
  diffRow: { flexDirection: 'row', gap: 8 },
  diffChip: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  diffChipText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  twoCol: { flexDirection: 'row', gap: 12 },
  dateBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateText: { fontFamily: 'Inter_400Regular', fontSize: 15 },
  textArea: {
    minHeight: 100, borderRadius: 12, borderWidth: 1,
    padding: 14, fontFamily: 'Inter_400Regular', fontSize: 15,
    textAlignVertical: 'top',
  },
  captionBox: {
    borderRadius: 14, borderWidth: 1, padding: 14, minHeight: 100,
  },
  captionInput: { fontFamily: 'Inter_400Regular', fontSize: 15, textAlignVertical: 'top' },
  locationRow2: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, borderWidth: 1,
    paddingHorizontal: 14, height: 48, gap: 10,
  },
  locationInput: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15 },
});
