import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode, useEffect, useState } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

const C = {
  frame: ['#cfc8c1', '#e9e5e1'] as const,
  card: ['#f8f7f5', '#e7e4e1'] as const,
  map: '#242f3e',
  text: '#111',
  sub: '#6e6e73',
};

function Card({ style, children }: { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  return (
    <LinearGradient colors={C.card} style={[styles.card, style]}>
      {children}
    </LinearGradient>
  );
}

function ClockCard() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <Card>
      <Text style={styles.time}>
        {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
      <Text style={styles.date}>
        {now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' })}
      </Text>
    </Card>
  );
}

function NowPlayingCard() {
  return (
    <Card style={styles.music}>
      <View style={styles.art}>
        <View style={styles.ytm} accessibilityLabel="YouTube Music">
          <View style={styles.ytmRing}>
            <Ionicons name="play" size={30} color="#fff" style={{ marginLeft: 4 }} />
          </View>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>Not playing</Text>
      <Text style={styles.artist} numberOfLines={1}>YouTube Music</Text>
      <View style={styles.controls}>
        <Pressable hitSlop={16} accessibilityLabel="Previous"><Ionicons name="play-back" size={40} color={C.text} /></Pressable>
        <Pressable hitSlop={16} accessibilityLabel="Play"><Ionicons name="play" size={56} color={C.text} /></Pressable>
        <Pressable hitSlop={16} accessibilityLabel="Next"><Ionicons name="play-forward" size={40} color={C.text} /></Pressable>
      </View>
    </Card>
  );
}

function Dashboard() {
  useKeepAwake();
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={C.frame}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.root, { paddingTop: insets.top + GAP, paddingBottom: insets.bottom + GAP }]}
    >
      <StatusBar style="dark" />
      <View style={styles.side}>
        <ClockCard />
        <NowPlayingCard />
      </View>
      <View style={styles.map}>
        <Text style={[styles.artist, { color: '#9aa4b1' }]}>Map</Text>
      </View>
    </LinearGradient>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Dashboard />
    </SafeAreaProvider>
  );
}

const GAP = 10;
const RADIUS = 28;

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', paddingHorizontal: GAP, gap: GAP },
  side: { flex: 3, gap: GAP },
  map: { flex: 7, borderRadius: RADIUS, overflow: 'hidden', backgroundColor: C.map, alignItems: 'center', justifyContent: 'center' },
  card: {
    borderRadius: RADIUS, padding: 20, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
  },
  time: { fontSize: 64, fontWeight: '600', color: C.text, fontVariant: ['tabular-nums'] },
  date: { fontSize: 18, color: C.sub },
  music: { flex: 1, gap: 8 },
  art: {
    width: 140, height: 140, borderRadius: 30, marginBottom: 8, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  ytm: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#ff0000', alignItems: 'center', justifyContent: 'center' },
  ytmRing: { width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '600', color: C.text },
  artist: { fontSize: 17, color: C.sub },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 36, marginTop: 12 },
});
