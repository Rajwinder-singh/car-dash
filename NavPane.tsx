import {
  AudioGuidanceMode,
  LatLng,
  NavigationNightMode,
  NavigationSessionStatus,
  NavigationView,
  RouteStatus,
  TravelMode,
  useNavigation,
} from '@googlemaps/react-native-navigation-sdk';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function NavPane() {
  const { navigationController, setOnLocationChanged, setOnArrival, removeAllListeners } = useNavigation();
  const [ready, setReady] = useState(false);
  const [hasFix, setHasFix] = useState(false);
  const [dest, setDest] = useState<LatLng | null>(null);
  const [guiding, setGuiding] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setOnLocationChanged(() => setHasFix(true));
    setOnArrival((e) => {
      if (!e.isFinalDestination) return;
      navigationController.stopGuidance();
      setGuiding(false);
      setDest(null);
    });
    (async () => {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) return setMessage('Location permission denied. Enable it in Settings.');
      if (!(await navigationController.showTermsAndConditionsDialog())) return setMessage('Navigation terms declined.');
      const status = await navigationController.init();
      if (status !== NavigationSessionStatus.OK) return setMessage(`Navigation failed to start: ${status}`);
      await navigationController.setAudioGuidanceSettings({
        guidanceMode: AudioGuidanceMode.VOICE_ALERTS_AND_GUIDANCE,
        vibrationEnabled: false,
        bluetoothAudioEnabled: true,
      });
      setReady(true);
    })().catch((e) => setMessage(String(e)));
    return () => removeAllListeners();
  }, [navigationController]);

  async function start() {
    if (!dest) return;
    const status = await navigationController.setDestinations([{ title: 'Destination', position: dest }], {
      routingOptions: { travelMode: TravelMode.DRIVING },
      displayOptions: { showDestinationMarkers: true },
    });
    if (status !== RouteStatus.OK) return setMessage(`No route: ${status}`);
    await navigationController.startGuidance();
    setMessage(null);
    setGuiding(true);
  }

  async function stop() {
    await navigationController.stopGuidance();
    await navigationController.clearDestinations();
    setGuiding(false);
    setDest(null);
  }

  const hint = !ready ? 'Starting navigation…' : !hasFix ? 'Waiting for GPS…' : !dest ? 'Tap the map to pick a destination' : null;

  return (
    <View style={styles.fill}>
      <NavigationView
        style={styles.fill}
        navigationNightMode={NavigationNightMode.FORCE_NIGHT}
        myLocationEnabled
        onMapClick={(p) => !guiding && setDest(p)}
      />
      {(message ?? (guiding ? null : hint)) && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>{message ?? hint}</Text>
        </View>
      )}
      {ready && hasFix && (dest || guiding) && (
        <Pressable
          style={[styles.button, { backgroundColor: guiding ? '#d93025' : '#1a73e8' }]}
          onPress={guiding ? stop : start}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>{guiding ? 'End' : 'Go'}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  banner: {
    position: 'absolute', top: 16, alignSelf: 'center',
    backgroundColor: 'rgba(32,33,36,0.9)', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10,
  },
  bannerText: { color: '#fff', fontSize: 17 },
  button: {
    position: 'absolute', bottom: 24, right: 24, minWidth: 120, height: 64, borderRadius: 32,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24,
  },
  buttonText: { color: '#fff', fontSize: 22, fontWeight: '700' },
});
