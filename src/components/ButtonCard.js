import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function ButtonCard({ title, icon, onPress, variant = 'default', subtitle }) {
  const getContainerStyle = () => {
    switch (variant) {
      case 'danger': return [styles.card, styles.dangerCard];
      case 'warning': return [styles.card, styles.warningCard];
      case 'safe': return [styles.card, styles.safeCard];
      default: return [styles.card, styles.defaultCard];
    }
  };

  if (variant === 'danger') {
    return (
      <TouchableOpacity style={getContainerStyle()} onPress={onPress} activeOpacity={0.8}>
        <Text style={styles.dangerIcon}>{icon}</Text>
        <Text style={styles.dangerTitle}>{title}</Text>
        {subtitle && <Text style={styles.subtitleCenter}>{subtitle}</Text>}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={getContainerStyle()} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { 
    width: '100%', borderRadius: 12, padding: 22, flexDirection: 'row', 
    alignItems: 'center', marginBottom: 16, elevation: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.6, shadowRadius: 10 
  },
  defaultCard: { backgroundColor: '#121826', borderWidth: 1, borderColor: 'rgba(255, 215, 0, 0.5)' },
  warningCard: { backgroundColor: '#181204', borderWidth: 1, borderColor: '#FFD700' }, 
  safeCard: { backgroundColor: '#0A1A10', borderWidth: 1, borderColor: '#10B981' }, 
  dangerCard: { 
    backgroundColor: '#FF3B3B', flexDirection: 'column', justifyContent: 'center', 
    paddingVertical: 45, borderWidth: 3, borderColor: '#FF8888',
    shadowColor: '#FF3B3B', shadowOpacity: 0.8, shadowRadius: 20, elevation: 15
  },
  iconContainer: { 
    marginRight: 20, backgroundColor: 'rgba(255, 215, 0, 0.1)', 
    padding: 14, borderRadius: 50, borderWidth: 1, borderColor: 'rgba(255, 215, 0, 0.3)' 
  },
  icon: { fontSize: 32 },
  dangerIcon: { fontSize: 50, marginBottom: 15 },
  textContainer: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '800', color: '#F8FAFC', textTransform: 'uppercase', letterSpacing: 1 },
  dangerTitle: { fontSize: 32, fontWeight: '900', color: '#FFFFFF', textAlign: 'center', letterSpacing: 2 },
  subtitle: { fontSize: 13, color: '#A0AABF', marginTop: 4, fontWeight: '600' },
  subtitleCenter: { fontSize: 15, color: '#FFF2F2', marginTop: 8, fontWeight: '700', textAlign: 'center' },
});
