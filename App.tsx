import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';

const palettes = {
  light: { frame: '#d9d6d2', card: '#ecebe9', map: '#c9dbe8', text: '#111', sub: '#6b6b6b', art: '#c7c7cc' },
  dark: { frame: '#000', card: '#1c1c1e', map: '#1f2a33', text: '#fff', sub: '#8e8e93', art: '#3a3a3c' },
};
type Palette = typeof palettes.light;

function ClockCard({ c }: { c: Palette }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <View style={[styles.card, { backgroundColor: c.card }]}>
      <Text style={[styles.time, { color: c.text }]}>
        {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
      <Text style={[styles.date, { color: c.sub }]}>
        {now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' })}
      </Text>
    </View>
  );
}

function NowPlayingCard({ c }: { c: Palette }) {
  return (
    <View style={[styles.card, styles.music, { backgroundColor: c.card }]}>
      <View style={[styles.art, { backgroundColor: c.art }]}>
        <Ionicons name="musical-notes" size={56} color={c.sub} />
      </View>
      <Text style={[styles.title, { color: c.text }]} numberOfLines={1}>Not playing</Text>
      <Text style={[styles.artist, { color: c.sub }]} numberOfLines={1}>YouTube Music</Text>
      <View style={styles.controls}>
        <Pressable hitSlop={16} accessibilityLabel="Previous"><Ionicons name="play-back" size={40} color={c.text} /></Pressable>
        <Pressable hitSlop={16} accessibilityLabel="Play"><Ionicons name="play" size={56} color={c.text} /></Pressable>
        <Pressable hitSlop={16} accessibilityLabel="Next"><Ionicons name="play-forward" size={40} color={c.text} /></Pressable>
      </View>
    </View>
  );
}

export default function App() {
  useKeepAwake();
  const c = palettes[useColorScheme() === 'light' ? 'light' : 'dark'];
  return (
    <View style={[styles.root, { backgroundColor: c.frame }]}>
      <StatusBar hidden />
      <View style={styles.side}>
        <ClockCard c={c} />
        <NowPlayingCard c={c} />
      </View>
      <View style={[styles.map, { backgroundColor: c.map }]}>
        <Text style={{ color: c.sub, fontSize: 20 }}>Map</Text>
      </View>
    </View>
  );
}

const GAP = 10;
const RADIUS = 28;

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', padding: GAP, gap: GAP },
  side: { flex: 3, gap: GAP },
  map: { flex: 7, borderRadius: RADIUS, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  card: { borderRadius: RADIUS, padding: 20, alignItems: 'center', justifyContent: 'center' },
  time: { fontSize: 64, fontWeight: '300', fontVariant: ['tabular-nums'] },
  date: { fontSize: 18 },
  music: { flex: 1, gap: 8 },
  art: { width: 140, height: 140, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '600' },
  artist: { fontSize: 17 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 36, marginTop: 12 },
});
