import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import * as Speech from 'expo-speech';

export default function ChatbotScreen({ navigate }) {
  const [messages, setMessages] = useState([
    { id: '1', text: "Accessing Central Legal Databanks. State your query regarding safety, stalking, or IPC codes.", sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    
    setTimeout(() => {
      let botResponse = "Unrecognized keyword. Please query specific assault variables like 'stalking' or 'harassment'.";
      const lowerInput = inputText.toLowerCase();

      if (lowerInput.includes('follow') || lowerInput.includes('stalk')) {
        botResponse = "[DB MATCH] Stalking is actionable under IPC Section 354D. Evacuate to a secure sector and hold.";
      } else if (lowerInput.includes('harass') || lowerInput.includes('harassment')) {
        botResponse = "[DB MATCH] Sexual harassment violates IPC Section 354A. System allows filing explicit warrants on 1091.";
      } else if (lowerInput.includes('kidnap')) {
        botResponse = "[DB MATCH: CRITICAL] Abduction violates IPC Section 363. Executing override. Ping SOS immediately.";
      } else if (lowerInput.includes('help') || lowerInput.includes('emergency')) {
        botResponse = "Engage Threat Protocol (SOS). Do not break movement patterns until safe.";
      }

      setMessages(prev => [...prev, { id: Date.now().toString() + 'bot', text: botResponse, sender: 'bot' }]);
    }, 600);

    setInputText('');
  };

  const speakMessage = (text) => {
    Speech.stop();
    Speech.speak(text, { pitch: 1, rate: 0.95 });
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigate('Home')}>
          <Text style={styles.backText}>← RETURN</Text>
        </TouchableOpacity>
        <Text style={styles.title}>INTEL DATABANK</Text>
      </View>

      <ScrollView style={styles.chatArea} contentContainerStyle={{ padding: 20 }}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.messageWrapper, msg.sender === 'user' ? styles.userWrapper : styles.botWrapper]}>
            <View style={[styles.messageBubble, msg.sender === 'user' ? styles.userBubble : styles.botBubble]}>
              <Text style={msg.sender === 'user' ? styles.messageTextUser : styles.messageTextBot}>{msg.text}</Text>
            </View>
            {msg.sender === 'bot' && (
              <TouchableOpacity onPress={() => speakMessage(msg.text)} style={styles.speakerBtn}>
                <Text style={styles.speakerIcon}>🔊</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="QUERY DATABANK..."
          placeholderTextColor="#757575"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendText}>SEND</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F1A' },
  header: {
    padding: 20, paddingTop: 50, borderBottomWidth: 2, borderColor: '#FFD700',
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#121826',
    elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 5
  },
  backButton: { marginRight: 20, padding: 8, backgroundColor: '#0B0F1A', borderRadius: 6, borderWidth: 1, borderColor: '#FFD700' },
  backText: { fontSize: 12, color: '#FFD700', fontWeight: '900', letterSpacing: 1 },
  title: { fontSize: 20, fontWeight: '900', color: '#FFD700', letterSpacing: 2 },
  chatArea: { flex: 1 },
  
  messageWrapper: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, maxWidth: '85%' },
  userWrapper: { alignSelf: 'flex-end', justifyContent: 'flex-end' },
  botWrapper: { alignSelf: 'flex-start' },
  
  messageBubble: { padding: 18, borderRadius: 8, elevation: 5 },
  // Intelligence coloring: User logs are standard dark gold. System logs are dark grey with sharp yellow borders.
  userBubble: { backgroundColor: '#FFD700', borderBottomRightRadius: 2, borderWidth: 1, borderColor: '#ccac00' },
  botBubble: { backgroundColor: '#121826', borderBottomLeftRadius: 2, borderWidth: 1, borderColor: '#FFD700' },
  
  messageTextUser: { color: '#0B0F1A', fontSize: 14, lineHeight: 22, fontWeight: '800', letterSpacing: 0.5 },
  messageTextBot: { color: '#A0AABF', fontSize: 14, lineHeight: 22, fontWeight: '700', letterSpacing: 0.5 },
  
  speakerBtn: { marginLeft: 12, padding: 10, backgroundColor: '#121826', borderRadius: 50, borderWidth: 1, borderColor: '#FFD700' },
  speakerIcon: { fontSize: 16 },
  
  inputArea: {
    flexDirection: 'row', padding: 15, backgroundColor: '#121826',
    borderTopWidth: 2, borderColor: '#FFD700', alignItems: 'center', paddingBottom: 30
  },
  input: { flex: 1, backgroundColor: '#0B0F1A', color: '#FFD700', borderRadius: 8, paddingHorizontal: 20, paddingVertical: 15, fontSize: 14, fontWeight: '900', letterSpacing: 1, borderWidth: 1, borderColor: '#334155' },
  sendButton: { marginLeft: 15, backgroundColor: '#FFD700', paddingVertical: 14, paddingHorizontal: 22, borderRadius: 8 },
  sendText: { color: '#0B0F1A', fontWeight: '900', fontSize: 14, letterSpacing: 1 }
});
