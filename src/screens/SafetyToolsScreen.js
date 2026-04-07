import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Modal, ScrollView } from 'react-native';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import ButtonCard from '../components/ButtonCard';

export default function SafetyToolsScreen({ navigate }) {
  const [alarmSound, setAlarmSound] = useState(null);
  const [callModalVisible, setCallModalVisible] = useState(false);
  const [callStatus, setCallStatus] = useState('incoming'); 
  const [ringtoneSound, setRingtoneSound] = useState(null);

  useEffect(() => {
    return () => {
      if (alarmSound) alarmSound.unloadAsync();
      if (ringtoneSound) ringtoneSound.unloadAsync();
      Speech.stop();
    };
  }, [alarmSound, ringtoneSound]);

  const playAlarm = async () => {
    try {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, shouldDuckAndroid: true });
      const { sound: audioSound } = await Audio.Sound.createAsync(require('../../assets/alarm.mp3'), { shouldPlay: false, isLooping: true, volume: 1.0 });
      setAlarmSound(audioSound);
      await audioSound.playAsync();

      Alert.alert("COVERT ALARM PLAYING", "Loud tactical siren activated.", [{ text: "TERMINATE ALARM", onPress: async () => {
        try { await audioSound.stopAsync(); await audioSound.unloadAsync(); } catch (e) {}
        setAlarmSound(null);
      }}]);
    } catch (e) {}
  };

  const triggerFakeCall = async () => {
    setCallStatus('incoming');
    setCallModalVisible(true);
    try {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, shouldDuckAndroid: true });
      const { sound: ringSound } = await Audio.Sound.createAsync(require('../../assets/iphone_ringtone.mp3'));
      await ringSound.setIsLoopingAsync(true);
      await ringSound.setVolumeAsync(1.0);
      setRingtoneSound(ringSound);
      await ringSound.playAsync();

      setTimeout(() => Speech.speak("Incoming call from HQ", { pitch: 1, rate: 0.95 }), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  const acceptCall = async () => {
    try {
      if (ringtoneSound) { await ringtoneSound.stopAsync(); await ringtoneSound.unloadAsync(); }
      Speech.stop();
    } catch (e) {}
    setCallStatus('connected');
  };

  const rejectCall = async () => {
    try {
      if (ringtoneSound) { await ringtoneSound.stopAsync(); await ringtoneSound.unloadAsync(); }
      Speech.stop();
    } catch (e) {}
    setCallModalVisible(false);
    setRingtoneSound(null);
  };

  const simulateDrop = () => {
    Speech.speak("Warning. Accelormeter spike detected. Hardware drop likely.", { pitch: 1, rate: 0.95 });
    Alert.alert(
      "⚠️ ACCELEROMETER SPIKE",
      "Tactical hardware drop or collision sprint detected. Verify status?",
      [
        { text: "STATUS SECURE", style: "cancel" },
        { text: "PULL FIRE ALARM (SOS)", style: "destructive", onPress: () => navigate('SOS') }
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Home')}>
        <Text style={styles.backText}>← RETURN</Text>
      </TouchableOpacity>
      
      <Text style={styles.title}>TACTICAL SUITE</Text>

      <View style={styles.toolsContainer}>
        <ButtonCard title="GPS HUD" subtitle="Verify live positioning" icon="📍" onPress={() => navigate('Location')} />
        <ButtonCard title="Tactical Siren" subtitle="Loop maximum volume alarm" icon="🔊" variant="warning" onPress={playAlarm} />
        <ButtonCard title="Spoof Call" subtitle="Trigger spoofed incoming route" icon="📱" onPress={triggerFakeCall} />
        
        <ButtonCard title="Ghost Protocol" subtitle="Blind UI & stream feeds covertly" icon="🏃‍♀️" variant="safe" onPress={() => navigate('Escape')} />
        <ButtonCard title="Hardware Drop" subtitle="Simulate device loss" icon="📵" onPress={simulateDrop} />
      </View>

      <Modal visible={callModalVisible} animationType="slide" transparent={false}>
        <View style={styles.callModalContainer}>
          <Text style={styles.callerStatus}>{callStatus === 'incoming' ? '📞 SECURE INBOUND...' : '00:01 SECURE LINE'}</Text>
          <Text style={styles.callerName}>HQ / COMMAND</Text>
          <Text style={styles.callerNumber}>Encrypted Subnet</Text>
          {callStatus === 'connected' && <Text style={styles.connectedText}>UPLINK CONNECTED</Text>}
          <View style={styles.callButtonsPanel}>
            <TouchableOpacity style={styles.rejectButton} onPress={rejectCall}><Text style={styles.callButtonIcon}>📵</Text></TouchableOpacity>
            {callStatus === 'incoming' && <TouchableOpacity style={styles.acceptButton} onPress={acceptCall}><Text style={styles.callButtonIcon}>📞</Text></TouchableOpacity>}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#0B0F1A', paddingBottom: 40 },
  backButton: { marginTop: 30, marginBottom: 10, alignSelf: 'flex-start', backgroundColor: '#121826', padding: 10, borderRadius: 6, borderWidth: 1, borderColor: '#FFD700' },
  backText: { fontSize: 12, color: '#FFD700', fontWeight: '900', letterSpacing: 1.5 },
  title: { fontSize: 26, fontWeight: '900', marginVertical: 30, color: '#FFD700', textAlign: 'center', letterSpacing: 3 },
  toolsContainer: { alignItems: 'center' },
  callModalContainer: { flex: 1, backgroundColor: '#0B0F1A', alignItems: 'center', paddingTop: 100 },
  callerStatus: { color: '#FFD700', fontSize: 14, marginBottom: 10, fontWeight: '800', letterSpacing: 2 },
  callerName: { color: '#F8FAFC', fontSize: 44, fontWeight: '900', letterSpacing: 1 },
  callerNumber: { color: '#A0AABF', fontSize: 16, fontWeight: '700', marginTop: 5, letterSpacing: 1.5 },
  connectedText: { color: '#10B981', fontSize: 20, fontWeight: '900', marginTop: 50, letterSpacing: 2 },
  callButtonsPanel: { position: 'absolute', bottom: 80, flexDirection: 'row', width: '100%', justifyContent: 'space-evenly' },
  rejectButton: { backgroundColor: '#FF3B3B', width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FF8888', shadowColor: '#FF3B3B', shadowOpacity: 0.6, shadowRadius: 10 },
  acceptButton: { backgroundColor: '#10B981', width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#4ADE80', shadowColor: '#10B981', shadowOpacity: 0.6, shadowRadius: 10 },
  callButtonIcon: { fontSize: 32 }
});
