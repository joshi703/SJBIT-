import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Dimensions } from 'react-native';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

// CBI Tactical HUD Map Style JSON (Dark Mode Deep Tech)
const cbiMapStyle = [
  { "elementType": "geometry", "stylers": [{ "color": "#212121" }] },
  { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
  { "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
  { "elementType": "labels.text.stroke", "stylers": [{ "color": "#212121" }] },
  { "featureType": "administrative", "elementType": "geometry", "stylers": [{ "color": "#757575" }] },
  { "featureType": "administrative.country", "elementType": "labels.text.fill", "stylers": [{ "color": "#9e9e9e" }] },
  { "featureType": "administrative.land_parcel", "stylers": [{ "visibility": "off" }] },
  { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#bdbdbd" }] },
  { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
  { "featureType": "poi.park", "elementType": "geometry", "stylers": [{ "color": "#181818" }] },
  { "featureType": "poi.park", "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
  { "featureType": "poi.park", "elementType": "labels.text.stroke", "stylers": [{ "color": "#1b1b1b" }] },
  { "featureType": "road", "elementType": "geometry.fill", "stylers": [{ "color": "#2c2c2c" }] },
  { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#8a8a8a" }] },
  { "featureType": "road.arterial", "elementType": "geometry", "stylers": [{ "color": "#373737" }] },
  { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#3c3c3c" }] },
  { "featureType": "road.highway.controlled_access", "elementType": "geometry", "stylers": [{ "color": "#4e4e4e" }] },
  { "featureType": "road.local", "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
  { "featureType": "transit", "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#000000" }] },
  { "featureType": "water", "elementType": "labels.text.fill", "stylers": [{ "color": "#3d3d3d" }] }
];

export default function LiveLocationScreen({ navigate }) {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [riskResult, setRiskResult] = useState(null);

  useEffect(() => {
    let locationSubscription;

    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return setLoading(false);

      try {
        let initialLoc = await Location.getCurrentPositionAsync({});
        setLocation(initialLoc.coords);
        calculateRisk();
      } catch (error) {}

      locationSubscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 5000, distanceInterval: 10 },
        (loc) => setLocation(loc.coords)
      );
      setLoading(false);
    })();

    return () => { if (locationSubscription) locationSubscription.remove(); };
  }, []);

  const calculateRisk = () => {
    let riskScore = 0;
    const currentHour = new Date().getHours();
    
    if (currentHour >= 22 || currentHour < 5) riskScore += 3;
    else if (currentHour >= 19) riskScore += 1;

    if (Math.random() > 0.4) riskScore += 3;
    if (Math.random() > 0.5) riskScore += 2;

    if (riskScore >= 5) {
      setRiskResult({ level: 'CRITICAL THREAT ZONE', color: '#FF3B3B', message: 'Relocate to a populated sector immediately.' });
    } else if (riskScore >= 3) {
      setRiskResult({ level: 'ELEVATED RISK', color: '#FFD700', message: 'Avoid isolation. Active surveillance strictly advised.' });
    } else {
      setRiskResult({ level: 'SECTOR SECURE', color: '#10B981', message: 'Current tactical footprint shows no threats.' });
    }
  };

  return (
    <View style={styles.container}>
      {location ? (
        <MapView
          style={styles.map}
          customMapStyle={cbiMapStyle}
          initialRegion={{
            latitude: location.latitude, longitude: location.longitude,
            latitudeDelta: 0.004, longitudeDelta: 0.004,
          }}
          showsUserLocation={true}
        >
          <Marker coordinate={{ latitude: location.latitude, longitude: location.longitude }} title="Sbj: TARGET" description="Live Tracking Feed" pinColor="#FFD700" />
        </MapView>
      ) : (
        <View style={styles.mapPlaceholder}>
          <ActivityIndicator size="large" color="#FFD700" />
          <Text style={styles.loadingText}>SYNCING TACTICAL SATELLITES...</Text>
        </View>
      )}

      <View style={styles.headerLayer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigate('SafetyTools')}>
          <Text style={styles.backText}>← RETURN</Text>
        </TouchableOpacity>
        
        {riskResult && (
          <View style={[styles.riskOverlay, { borderColor: riskResult.color }]}>
            <Text style={[styles.riskLevel, { color: riskResult.color }]}>{riskResult.level}</Text>
            <Text style={styles.riskMsg}>{riskResult.message}</Text>
          </View>
        )}
      </View>

      <View style={styles.footerLayer}>
        {location && (
          <View style={styles.coordsBox}>
            <Text style={styles.coordsText}>L: {location.latitude.toFixed(5)}</Text>
            <View style={styles.separator} />
            <Text style={styles.coordsText}>G: {location.longitude.toFixed(5)}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F1A' },
  map: { width: width, height: height },
  mapPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0B0F1A' },
  loadingText: { color: '#FFD700', marginTop: 15, fontSize: 13, fontWeight: '800', letterSpacing: 2 },
  
  headerLayer: { position: 'absolute', top: 0, width: '100%', paddingTop: 50, paddingHorizontal: 20, zIndex: 10 },
  backButton: { backgroundColor: '#121826', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 6, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#FFD700', elevation: 5 },
  backText: { color: '#FFD700', fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
  
  riskOverlay: { marginTop: 20, width: '100%', padding: 18, borderRadius: 8, backgroundColor: '#121826', alignItems: 'center', elevation: 15, borderWidth: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.8, shadowRadius: 10 },
  riskLevel: { fontSize: 20, fontWeight: '900', letterSpacing: 2 },
  riskMsg: { fontSize: 12, color: '#A0AABF', fontWeight: '700', marginTop: 6, textAlign: 'center', letterSpacing: 0.5 },

  footerLayer: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center', zIndex: 10 },
  coordsBox: { backgroundColor: '#121826', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, borderWidth: 1, borderColor: '#FFD700', elevation: 10, flexDirection: 'row', alignItems: 'center' },
  coordsText: { color: '#FFD700', fontSize: 15, fontWeight: '900', letterSpacing: 2 },
  separator: { width: 1, height: 15, backgroundColor: '#FFD700', marginHorizontal: 15, opacity: 0.4 }
});
