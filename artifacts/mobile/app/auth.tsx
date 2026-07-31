import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, Platform, KeyboardAvoidingView, ScrollView,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

type Step = 'login' | 'otp';

export default function AuthScreen() {
  const colors = useColors();
  const { login } = useAuth();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('login');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  async function handleSendOtp() {
    if (phone.length < 10) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStep('otp');
  }

  async function handleVerify() {
    if (otp.length < 4) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(true);
    await login(phone);
    setLoading(false);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={['#0A1F14', '#080E0B']}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800' }}
        style={styles.bgImage}
        blurRadius={20}
      />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(8,14,11,0.85)' }]} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingTop: topPad + 40, paddingBottom: botPad + 20 }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoArea}>
            <View style={styles.logoIcon}>
              <Ionicons name="map" size={36} color="#4ADE80" />
            </View>
            <Text style={styles.appName}>Trekk Buddy</Text>
            <Text style={styles.tagline}>Your adventure community</Text>
          </View>

          {/* Card */}
          <View style={[styles.card, { backgroundColor: 'rgba(16,26,18,0.9)', borderColor: 'rgba(45,155,111,0.2)' }]}>
            {step === 'login' ? (
              <>
                <Text style={styles.cardTitle}>Welcome back</Text>
                <Text style={[styles.cardSubtitle, { color: 'rgba(255,255,255,0.6)' }]}>
                  Enter your phone number to continue
                </Text>
                <View style={[styles.inputWrapper, { borderColor: 'rgba(45,155,111,0.4)', backgroundColor: 'rgba(22,33,24,0.8)' }]}>
                  <Text style={styles.flag}>🇮🇳 +91</Text>
                  <View style={styles.divider} />
                  <TextInput
                    style={styles.input}
                    placeholder="Phone number"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                    maxLength={10}
                  />
                </View>

                <TouchableOpacity
                  style={[styles.ctaBtn, { opacity: phone.length >= 10 ? 1 : 0.5 }]}
                  onPress={handleSendOtp}
                  disabled={phone.length < 10}
                  activeOpacity={0.85}
                >
                  <LinearGradient colors={['#2D9B6F', '#1A5C42']} style={styles.gradBtn}>
                    <Text style={styles.ctaBtnText}>Send OTP</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity onPress={() => setStep('login')} style={styles.backBtn}>
                  <Ionicons name="arrow-back" size={20} color="#4ADE80" />
                  <Text style={{ color: '#4ADE80', fontFamily: 'Inter_500Medium', fontSize: 14 }}>Change number</Text>
                </TouchableOpacity>
                <Text style={styles.cardTitle}>Verify OTP</Text>
                <Text style={[styles.cardSubtitle, { color: 'rgba(255,255,255,0.6)' }]}>
                  Enter the 6-digit code sent to +91 {phone}
                </Text>
                <View style={[styles.inputWrapper, { borderColor: 'rgba(45,155,111,0.4)', backgroundColor: 'rgba(22,33,24,0.8)' }]}>
                  <Ionicons name="shield-checkmark-outline" size={20} color="#4ADE80" />
                  <TextInput
                    style={[styles.input, { letterSpacing: 6 }]}
                    placeholder="• • • • • •"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    keyboardType="numeric"
                    value={otp}
                    onChangeText={setOtp}
                    maxLength={6}
                    autoFocus
                  />
                </View>

                <TouchableOpacity
                  style={[styles.ctaBtn, { opacity: otp.length >= 4 && !loading ? 1 : 0.5 }]}
                  onPress={handleVerify}
                  disabled={otp.length < 4 || loading}
                  activeOpacity={0.85}
                >
                  <LinearGradient colors={['#2D9B6F', '#1A5C42']} style={styles.gradBtn}>
                    <Text style={styles.ctaBtnText}>{loading ? 'Verifying...' : 'Verify & Continue'}</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.resendBtn}>
                  <Text style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter_400Regular', fontSize: 13 }}>
                    Resend OTP in 30s
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          <Text style={styles.tos}>
            By continuing you agree to our{' '}
            <Text style={{ color: '#4ADE80' }}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={{ color: '#4ADE80' }}>Privacy Policy</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgImage: { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' },
  scroll: { flexGrow: 1, paddingHorizontal: 24, justifyContent: 'center', gap: 24 },
  logoArea: { alignItems: 'center', gap: 8 },
  logoIcon: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: 'rgba(45,155,111,0.2)',
    borderWidth: 1, borderColor: 'rgba(45,155,111,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  appName: { fontFamily: 'Inter_700Bold', fontSize: 30, color: '#fff' },
  tagline: { fontFamily: 'Inter_400Regular', fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  card: {
    borderRadius: 24, borderWidth: 1,
    padding: 24, gap: 16,
  },
  cardTitle: { fontFamily: 'Inter_700Bold', fontSize: 22, color: '#fff' },
  cardSubtitle: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderRadius: 14,
    paddingHorizontal: 16, height: 56, gap: 10,
  },
  flag: { fontSize: 15, color: '#fff', fontFamily: 'Inter_500Medium' },
  divider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.2)' },
  input: { flex: 1, color: '#fff', fontFamily: 'Inter_500Medium', fontSize: 16 },
  ctaBtn: { borderRadius: 14, overflow: 'hidden' },
  gradBtn: { paddingVertical: 16, alignItems: 'center' },
  ctaBtnText: { fontFamily: 'Inter_700Bold', fontSize: 16, color: '#fff' },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  resendBtn: { alignItems: 'center' },
  tos: { textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 18 },
});
