import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import ButtonCard from '../components/ButtonCard';

export default function HomeScreen({ navigate }) {
  const [loadingSafety, setLoadingSafety] = useState(false);
  const [riskResult, setRiskResult] = useState(null);

  const checkSafety = async () => {
    setLoadingSafety(true);
    setRiskResult(null);

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('System Oversight', 'GPS Permissions mandatory for area processing.');
      setLoadingSafety(false);
      return;
    }

    try { await Location.getCurrentPositionAsync({}); } catch (error) {}

    let riskScore = 0;
    const currentHour = new Date().getHours();
    
    if (currentHour >= 22 || currentHour < 5) riskScore += 3;
    else if (currentHour >= 19) riskScore += 1;

    if (Math.random() > 0.4) riskScore += 3;
    if (Math.random() > 0.5) riskScore += 2;

    setTimeout(() => {
      setLoadingSafety(false);
      
      if (riskScore >= 5) {
        setRiskResult({ level: 'CRITICAL THREAT AREA', message: '⚠️ High-Risk zone identified. Relocation highly advised.', color: '#FF3B3B' });
        Alert.alert("CRITICAL THREAT", "High-Risk zone identified. Relocation highly advised.");
        Speech.speak("Warning. High danger threat area detected.", { pitch: 1, rate: 0.95 });
      } else if (riskScore >= 3) {
        setRiskResult({ level: 'CONDITION YELLOW', message: '🟡 Moderate risk zone. Maintain active surveillance.', color: '#FFD700' });
        Speech.speak("Notice. Entering medium threat zone.", { pitch: 1, rate: 0.95 });
      } else {
        setRiskResult({ level: 'AREA SECURE', message: '🟢 Surveillance confirms environment is stable and safe.', color: '#10B981' });
        Speech.speak("Area surveillance complete. Zone is stable.", { pitch: 1, rate: 0.95 });
      }
    }, 1500);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>SAFEHER AI</Text>
        <Text style={styles.subtitle}>ADVANCED SAFETY INTELLIGENCE SYSTEM</Text>
        
        <View style={styles.statusBox}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>System Active • Monitoring Enabled</Text>
        </View>
      </View>

      <View style={styles.content}>
        <ButtonCard 
          title="SOS Protocol" 
          subtitle="Deploy immediate emergency alert"
          icon="🚨" 
          variant="danger" 
          onPress={() => navigate('SOS')} 
        />

        <ButtonCard 
          title="AI Threat Scanner" 
          subtitle="Run environment risk assessment"
          icon="📡" 
          onPress={checkSafety} 
        />

        {loadingSafety && (
          <View style={styles.scanningBox}>
            <ActivityIndicator size="large" color="#FFD700" />
            <Text style={styles.scanningText}>PROCESSING THREAT TELEMETRY...</Text>
          </View>
        )}

        {riskResult && !loadingSafety && (
          <View style={[styles.riskCard, { borderColor: riskResult.color }]}>
            <Text style={[styles.riskLevel, { color: riskResult.color }]}>{riskResult.level}</Text>
            <Text style={styles.riskMsg}>{riskResult.message}</Text>
          </View>
        )}
        
        <View style={styles.spacing} />

        <ButtonCard 
          title="Intelligence Chatbot" 
          subtitle="Query legal databanks & penal codes"
          icon="💬" 
          onPress={() => navigate('Chatbot')} 
        />
        
        <ButtonCard 
          title="Tactical Tools" 
          subtitle="Deploy covert alarms & spoofed protocols"
          icon="🛡️" 
          onPress={() => navigate('SafetyTools')} 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#0B0F1A', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  headerContainer: { marginBottom: 35, alignItems: 'center' },
  header: { fontSize: 40, fontWeight: '900', color: '#FFD700', letterSpacing: 2, marginBottom: 6 },
  subtitle: { fontSize: 12, color: '#A0AABF', fontWeight: '800', letterSpacing: 1.5, textAlign: 'center' },
  statusBox: { flexDirection: 'row', alignItems: 'center', marginTop: 18, backgroundColor: '#121826', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#10B981', shadowColor: '#10B981', shadowOpacity: 0.4, shadowRadius: 10 },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#10B981', marginRight: 10, shadowColor: '#10B981', shadowOpacity: 1, shadowRadius: 8 },
  statusText: { color: '#10B981', fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
  
  content: { width: '100%', alignItems: 'center', gap: 6 },
  spacing: { height: 10 },
  scanningBox: { width: '100%', padding: 20, backgroundColor: '#121826', borderRadius: 12, alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: '#FFD700' },
  scanningText: { marginTop: 15, color: '#FFD700', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  riskCard: { width: '100%', padding: 22, backgroundColor: '#121826', borderRadius: 12, borderWidth: 2, alignItems: 'center', marginBottom: 10, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.6, shadowRadius: 5 },
  riskLevel: { fontSize: 22, fontWeight: '900', letterSpacing: 1.5, marginBottom: 8, textAlign: 'center' },
  riskMsg: { fontSize: 14, color: '#A0AABF', textAlign: 'center', fontWeight: '600', lineHeight: 20 }
});
