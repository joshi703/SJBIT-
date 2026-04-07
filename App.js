import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, SafeAreaView, Platform, StatusBar, Alert, TouchableWithoutFeedback, View } from 'react-native';
import * as Speech from 'expo-speech';
import HomeScreen from './src/screens/HomeScreen';
import SOSScreen from './src/screens/SOSScreen';
import LiveLocationScreen from './src/screens/LiveLocationScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import SafetyToolsScreen from './src/screens/SafetyToolsScreen';
import EscapeModeScreen from './src/screens/EscapeModeScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const timerRef = useRef(null);

  const resetInactivityTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    
    timerRef.current = setTimeout(() => {
      Speech.speak("Warning. Unusual inactivity detected. Are you safe?", { pitch: 1, rate: 0.95 });
      Alert.alert(
        "⚠️ Unusual Inactivity Detected", 
        "No system interactions registered. Are you secure?",
        [
          { text: "I'm Safe", onPress: resetInactivityTimer },
          { text: "TRIGGER SOS", style: 'destructive', onPress: () => setCurrentScreen('SOS') }
        ]
      );
    }, 45000); 
  };

  useEffect(() => {
    resetInactivityTimer();
    return () => clearTimeout(timerRef.current);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home': return <HomeScreen navigate={setCurrentScreen} />;
      case 'SOS': return <SOSScreen navigate={setCurrentScreen} />;
      case 'Location': return <LiveLocationScreen navigate={setCurrentScreen} />;
      case 'Chatbot': return <ChatbotScreen navigate={setCurrentScreen} />;
      case 'SafetyTools': return <SafetyToolsScreen navigate={setCurrentScreen} />;
      case 'Escape': return <EscapeModeScreen navigate={setCurrentScreen} />;
      default: return <HomeScreen navigate={setCurrentScreen} />;
    }
  };

  return (
    <TouchableWithoutFeedback onPress={resetInactivityTimer}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0B0F1A" />
        <View style={{ flex: 1 }}>
          {renderScreen()}
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F1A',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
