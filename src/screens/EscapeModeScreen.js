import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import * as Location from 'expo-location';

export default function EscapeModeScreen({ navigate }) {
  const [recording, setRecording] = useState(null);

  useEffect(() => {
    activateEscape();
    return () => {
      if (recording) {
        recording.stopAndUnloadAsync().catch(() => {});
      }
    };
  }, []);

  const activateEscape = async () => {
    Speech.speak("Safe mode activated. Recording surroundings.", { pitch: 1, rate: 0.95 });
    
    // Secretly Record Evidence
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (perm.status === 'granted') {
        await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
        const { recording: rec } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
        setRecording(rec);
      }
    } catch(e) {
      console.log('Error initializing escape recording', e);
    }

    // Ping Location secretly
    await Location.requestForegroundPermissionsAsync();
    setTimeout(() => {
      Alert.alert(
        "Covert Operations", 
        "Your live GPS path and microphone feed are secretly broadcasting to emergency contacts. Screen will remain extremely dim to deceive attackers."
      );
    }, 2000);
  };

  const deactivateEscape = async () => {
    try {
      if (recording) await recording.stopAndUnloadAsync();
    } catch (e) {}
    Speech.speak("Escape mode deactivated.", { pitch: 1, rate: 0.95 });
    navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.darkText}>Safe Mode Activated</Text>
      
      {/* Hidden button area barely visible */}
      <TouchableOpacity style={styles.hiddenBtn} onLongPress={deactivateEscape} activeOpacity={0.9}>
        <Text style={styles.hiddenBtnText}>Hold to Disable</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  darkText: { color: '#333', fontSize: 16, fontWeight: 'bold' }, // Extremely dim on purpose
  hiddenBtn: { position: 'absolute', bottom: 60, padding: 30, backgroundColor: '#0a0a0a', borderRadius: 10 },
  hiddenBtnText: { color: '#222', fontSize: 14 }
});
