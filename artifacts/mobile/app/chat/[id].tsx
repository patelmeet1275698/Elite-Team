import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Image, Platform, KeyboardAvoidingView,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { MOCK_CHATS, MOCK_MESSAGES, Message } from '@/constants/mockData';
import * as Haptics from 'expo-haptics';

export default function ChatRoomScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const chat = MOCK_CHATS.find((c) => c.id === id) ?? MOCK_CHATS[0];
  const [messages, setMessages] = useState<Message[]>(
    MOCK_MESSAGES.filter((m) => m.chatId === (id ?? 'c1')).reverse(),
  );
  const [text, setText] = useState('');

  function sendMessage() {
    if (!text.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newMsg: Message = {
      id: Date.now().toString(),
      chatId: id ?? 'c1',
      userId: 'me',
      user: MOCK_MESSAGES[0].user,
      text: text.trim(),
      timestamp: 'now',
      isMine: true,
    };
    setMessages((prev) => [newMsg, ...prev]);
    setText('');
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 4, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color={colors.foreground} />
        </TouchableOpacity>
        <Image source={{ uri: chat.avatar }} style={styles.chatAvatar} />
        <View style={styles.chatInfo}>
          <Text style={[styles.chatName, { color: colors.foreground }]} numberOfLines={1}>{chat.name}</Text>
          {chat.isGroup && (
            <Text style={[styles.chatMembers, { color: colors.mutedForeground }]}>{chat.members} members</Text>
          )}
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="more-vertical" size={22} color={colors.foreground} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          data={messages}
          inverted
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageBubble msg={item} colors={colors} />}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={[
          styles.inputBar,
          { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: botPad + 8 }
        ]}>
          <TouchableOpacity style={styles.attachBtn}>
            <Ionicons name="add-circle-outline" size={26} color={colors.primary} />
          </TouchableOpacity>
          <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { color: colors.foreground }]}
              placeholder="Message..."
              placeholderTextColor={colors.mutedForeground}
              value={text}
              onChangeText={setText}
              multiline
            />
            <TouchableOpacity>
              <Ionicons name="happy-outline" size={22} color={colors.mutedForeground} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={sendMessage}
            style={[styles.sendBtn, { backgroundColor: colors.primary }]}
          >
            <Ionicons name="send" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function MessageBubble({ msg, colors }: { msg: Message; colors: any }) {
  if (msg.isMine) {
    return (
      <View style={[styles.myBubbleRow]}>
        <View style={[styles.bubble, styles.myBubble, { backgroundColor: colors.primary }]}>
          <Text style={styles.myBubbleText}>{msg.text}</Text>
          <Text style={styles.timeText}>{msg.timestamp}</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={styles.theirBubbleRow}>
      <Image source={{ uri: msg.user.avatar }} style={styles.msgAvatar} />
      <View>
        <Text style={[styles.senderName, { color: colors.mutedForeground }]}>{msg.user.name}</Text>
        <View style={[styles.bubble, styles.theirBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.theirBubbleText, { color: colors.foreground }]}>{msg.text}</Text>
          <Text style={[styles.timeText, { color: colors.mutedForeground }]}>{msg.timestamp}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  backBtn: { padding: 4 },
  chatAvatar: { width: 40, height: 40, borderRadius: 20 },
  chatInfo: { flex: 1 },
  chatName: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  chatMembers: { fontFamily: 'Inter_400Regular', fontSize: 12 },
  iconBtn: { padding: 6 },
  messageList: { paddingHorizontal: 12, paddingVertical: 16 },
  myBubbleRow: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 },
  theirBubbleRow: { flexDirection: 'row', marginBottom: 8, gap: 8, alignItems: 'flex-end' },
  msgAvatar: { width: 32, height: 32, borderRadius: 16 },
  senderName: { fontFamily: 'Inter_500Medium', fontSize: 11, marginBottom: 3 },
  bubble: { maxWidth: '78%', borderRadius: 18, padding: 12, gap: 3 },
  myBubble: { borderBottomRightRadius: 4 },
  theirBubble: { borderBottomLeftRadius: 4, borderWidth: 1 },
  myBubbleText: { color: '#fff', fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 20 },
  theirBubbleText: { fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 20 },
  timeText: { fontSize: 10, fontFamily: 'Inter_400Regular', color: 'rgba(255,255,255,0.7)', textAlign: 'right' },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end',
    paddingHorizontal: 12, paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth, gap: 8,
  },
  attachBtn: { paddingBottom: 4 },
  inputWrapper: {
    flex: 1, flexDirection: 'row', alignItems: 'flex-end',
    borderRadius: 22, borderWidth: 1,
    paddingHorizontal: 14, paddingVertical: 8, gap: 8,
    minHeight: 44,
  },
  input: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15, maxHeight: 100 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
