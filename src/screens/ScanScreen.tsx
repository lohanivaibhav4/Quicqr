import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';

import Icon from 'react-native-vector-icons/Ionicons';

const ScanScreen = () => {
  const [isScanning, setIsScanning] = useState(false);

  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('back');  

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes) => {
      if (codes.length > 0 && codes[0].value) {
        setIsScanning(false);
        handleScannedResult(codes[0].value);
      }
    },
  });

  const handleScannedResult = (value: string) => {
    const isUrl = value.startsWith('http://') || value.startsWith('https://');

    Alert.alert(
      'QR Code Scanned',
      isUrl 
        ? `Detected Link:\n\n${value}\n\nDo you want to open this website?`
        : `Scanned Content:\n\n${value}`,
      [
        { text: 'Cancel', style: 'cancel' },
        isUrl
          ? {
              text: 'Open Link',
              onPress: () => Linking.openURL(value).catch(() =>
                Alert.alert('Error', 'Unable to open the link')
              ),
            }
          : { text: 'OK' },
      ]
    );
  };

  const startScanning = async () => {
    if (!hasPermission) {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert('Permission Denied', 'Camera permission is required.');
        return;
      }
    }

    if (!device) {
      Alert.alert('Camera Error', 'No back camera found on this device.');
      return;
    }

    setIsScanning(true);
  };

  
  useEffect(() => {
    return () => setIsScanning(false);
  }, []);

  return (
    <View style={styles.container}>
      {!isScanning ? (
        // Instruction + Button Screen
        <View style={styles.instructionContainer}>
          <Icon name="qr-code" size={110} color="#0066ff" />
          <Text style={styles.title}>Gatepass Scanner</Text>
          <Text style={styles.subtitle}>
            Tap below and point your camera at QR code given in the gatepass
          </Text>

          <TouchableOpacity style={styles.scanButton} onPress={startScanning}>
            <Icon name="camera" size={26} color="#fff" style={{ marginRight: 12 }} />
            <Text style={styles.scanButtonText}>START SCANNING</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // Camera View
        <View style={styles.cameraContainer}>
          {device && (
            <Camera
              style={StyleSheet.absoluteFill}
              device={device}
              isActive={isScanning}
              codeScanner={codeScanner}
            />
          )}

          <View style={styles.overlay}>
            <Text style={styles.overlayText}>Point camera at QR Code</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setIsScanning(false)}
            >
              <Icon name="close-circle" size={40} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  instructionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 25, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 12, lineHeight: 24 },
  scanButton: {
    marginTop: 60,
    backgroundColor: '#0066ff',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },

  cameraContainer: { flex: 1, backgroundColor: '#000' },
  overlay: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  overlayText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  closeButton: {
    position: 'absolute',
    top: 30,
    right: 25,
  },
});

export default ScanScreen;