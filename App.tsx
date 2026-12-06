import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <View style={styles.clock}>
      <Text style={styles.time}>
        {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
      <Text style={styles.date}>
        {now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' })}
      </Text>
    </View>
  );
}

export default function App() {
  useKeepAwake(); // car display must never auto-lock
  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <View style={styles.map}>
        <Text style={styles.placeholder}>Map</Text>
      </View>
      <View style={styles.side}>
        <Clock />
        <View style={styles.music}>
          <Text style={styles.placeholder}>Music</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', backgroundColor: '#000' },
  map: { flex: 7, backgroundColor: '#1c1f24', alignItems: 'center', justifyContent: 'center' },
  side: { flex: 3, padding: 16, gap: 16 },
  clock: { alignItems: 'center', paddingVertical: 12 },
  time: { color: '#fff', fontSize: 64, fontWeight: '200', fontVariant: ['tabular-nums'] },
  date: { color: '#9aa0a6', fontSize: 18 },
  music: { flex: 1, borderRadius: 16, backgroundColor: '#15171a', alignItems: 'center', justifyContent: 'center' },
  placeholder: { color: '#5f6368', fontSize: 20 },
});
