import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, SHIFTS } from '@/lib/types';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { places, recordHistory, setShift, shiftId } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const place = places.find((p) => p.id === id) ?? null;
  useEffect(() => { if (place) recordHistory('Viewed ' + place.name, 'place', place.id, place.area); }, [place, recordHistory]);
  if (!place) {
    return (
      <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="Place" />
          <View style={styles.card}><Text style={styles.title}>This place is not on the board</Text><Text style={styles.body}>It may have been cleared with the demo data. Head back to the board and pick another place.</Text><View style={styles.gap} /><PrimaryButton label="Back to the board" onPress={() => router.replace('/')} /></View>
        </ScrollView>
      </SafeAreaView></ScreenShell>
    );
  }
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title={place.kind === 'fridge' ? 'Community fridge' : 'Food pantry'} />
        <View style={styles.banner}>
          <Text style={styles.bannerName}>{place.name}</Text>
          <Text style={styles.bannerMeta}>{place.area} · {place.distance} · {place.openNow ? 'Open now' : 'Check hours before you go'}</Text>
          <Text style={styles.demoTag}>DEMO LISTING</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.subhead}>Hours</Text><Text style={styles.body}>{place.hours}</Text>
          <Text style={styles.subhead}>Good to know</Text><Text style={styles.body}>{place.note}</Text>
          <Text style={styles.subhead}>Most needed right now</Text>
          {place.needs.map((n) => (<Text key={n} style={styles.body}>• {n}</Text>))}
          <View style={styles.gap} />
          <PrimaryButton label="Build a donation bag" onPress={() => router.push('/bag')} />
          <View style={styles.gap} />
          <GhostButton label="Write a kind message" onPress={() => router.push('/write')} />
        </View>
        <View style={styles.card}>
          <Text style={styles.subhead}>Volunteer here</Text>
          <Text style={styles.body}>Pick a shift and it stays chosen for this visit. Your pick is saved to history so you can find it again.</Text>
          {SHIFTS.map((s) => (
            <GhostButton key={s.id} label={(shiftId === s.id ? 'Chosen: ' : '') + s.label + ' · ' + s.when} onPress={() => { setShift(s.id); recordHistory('Volunteer shift: ' + s.label, 'shift', s.id, s.when + ' · ' + s.role); }} />
          ))}
          <Text style={styles.finePrint}>{DISCLAIMER}</Text>
        </View>
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.forest, borderRadius: 28, padding: 20, ...shadows.glow },
  bannerName: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 30, lineHeight: 36, color: '#FFFFFF' },
  bannerMeta: { ...type.body, color: '#D9EADF', marginTop: 6 },
  demoTag: { ...type.label, color: palette.marigold, marginTop: 10 },
  card: { backgroundColor: palette.paper, borderRadius: 28, padding: 18, marginTop: 14, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  title: { ...type.title, color: palette.ink },
  subhead: { ...type.subtitle, color: palette.ink, marginTop: 12 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  gap: { height: 12 },
  finePrint: { ...type.caption, color: palette.inkLight, marginTop: 12, lineHeight: 17 },
});
