import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import Icon from 'react-native-vector-icons/Ionicons';

const DeliverScreen = () => {
  const [isNearLocation, setIsNearLocation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);

  
  const TARGET_LAT = 21.311442;   
  const TARGET_LNG = 81.558114;   
  const ALLOWED_RADIUS = 30;      // meters

  // Haversine formula to calculate distance in meters
  const getDistanceInMeters = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371000; // Earth radius in meters
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const checkLocation = () => {
    setLoading(true);

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentLocation({ lat: latitude, lng: longitude });

        const distance = getDistanceInMeters(
          latitude,
          longitude,
          TARGET_LAT,
          TARGET_LNG
        );

        const isClose = distance <= ALLOWED_RADIUS;
        setIsNearLocation(isClose);
        setLoading(false);

        if (!isClose) {
          Alert.alert(
            'Too Far',
            `You are ${Math.round(distance)} meters away from the delivery point.\n\nPlease move closer (within 30 meters).`
          );
        }
      },
      (error) => {
        setLoading(false);
        Alert.alert('Location Error', error.message);
      },
      {
        enableHighAccuracy: true,  
        timeout: 40000,
        maximumAge: 10000,
      }
    );
  };

 
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!loading) checkLocation();
//     }, 15000);

//     return () => clearInterval(interval);
//   });

  const handleDeliver = () => {
    if (isNearLocation) {
      Alert.alert('Success', 'Delivery Confirmed! 🎉');
      // Add delivery logic
    }
  };

  return (
    <View style={styles.container}>
      <Icon name="location" size={80} color="#0066ff" style={{ marginBottom: 20 }} />

      <Text style={styles.title}>Delivery Verification</Text>
      <Text style={styles.subtitle}>
        You must be within 30 meters of the delivery location to activate the button.
      </Text>

      {currentLocation && (
        <Text style={styles.locationText}>
          Current Distance: {currentLocation ? 
            Math.round(getDistanceInMeters(
              currentLocation.lat, 
              currentLocation.lng, 
              TARGET_LAT, 
              TARGET_LNG
            )) : '?'} meters
        </Text>
      )}

      <TouchableOpacity
        style={[
          styles.button,
          isNearLocation ? styles.buttonActive : styles.buttonInactive,
        ]}
        onPress={handleDeliver}
        disabled={!isNearLocation || loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            {isNearLocation ? 'CONFIRM DELIVERY' : 'MOVE CLOSER TO ACTIVATE'}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.checkButton} onPress={checkLocation}>
        <Text style={styles.checkButtonText}>Check My Location Now</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#555', marginBottom: 30 },
  locationText: { fontSize: 15, color: '#0066ff', marginBottom: 30, fontWeight: '500' },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 50,
    marginBottom: 20,
  },
  buttonActive: {
    backgroundColor: '#0066ff',
  },
  buttonInactive: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  checkButton: {
    padding: 12,
  },
  checkButtonText: {
    color: '#0066ff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default DeliverScreen;