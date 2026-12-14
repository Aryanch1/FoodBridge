import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { BasketMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { BAG_ITEMS, SHIFTS } from '@/lib/types';

export default function BagScreen() {
  const { bagItems, toggleBagItem, shiftId, setShift, recordHistory, reuseNote, reuseTick } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  type ScrollHandle = { scrollTo: (opts: { y: number; animated?: boolean }) => void };
  const scrollRef = useRef<ScrollHandle | null>(null);
  const [dismissedTick, setDismissedTick] = React.useState(0);
  const banner = reuseTick > dismissedTick && reuseNote ? 'Reused from history: ' + reuseNote + '. Your bag below is updated and highlighted.' : null;
  useEffect(() => {
    if (reuseTick > 0) scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [reuseTick]);
  const chosen = BAG_ITEMS.filter((i) => bagItems.includes(i.id));
  const saveBag = () => {
    recordHistory('Donation bag (' + chosen.length + ' items)', 'bag', null, chosen.map((c) => c.label).join(', '), chosen.map((c) => c.id));
  };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView ref={scrollRef as never} contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Donation bag" />
        {banner ? <View style={styles.banner}><Text style={styles.bannerText}>{banner}</Text></View> : null}
        <View style={styles.summary}>
          <BasketMark size={52} fill={BAG_ITEMS.length ? chosen.length / BAG_ITEMS.length : 0} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bigNum}>{chosen.length} of {BAG_ITEMS.length}</Text>
            <Text style={styles.body}>items in your bag. The basket fills as you add the things pantries ask for most. Your picks start fresh every visit.</Text>
          </View>
        </View>
        <Text style={styles.subhead}>Most needed items</Text>
        {BAG_ITEMS.map((item) => {
          const on = bagItems.includes(item.id);
          return (
            <Pressable key={item.id} onPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleBagItem(item.id); setDismissedTick(reuseTick); }} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
              style={[styles.itemCard, on && styles.itemOn]}>
              <View style={[styles.tick, on && styles.tickOn]}><Text style={styles.tickText}>{on ? '✓' : '+'}</Text></View>
              <View style={{ flex: 1 }}><Text style={styles.itemLabel}>{item.label}</Text><Text style={styles.body}>{item.why}</Text></View>
            </Pressable>
          );
        })}
        {chosen.length === 0 ? <Text style={styles.body}>Your bag is empty. Tap an item above to start, even one tin helps.</Text> : null}
        <View style={styles.gap} />
        <PrimaryButton label="Save bag to history" onPress={saveBag} disabled={chosen.length === 0} />
        <View style={styles.gap} />
        <GhostButton label="Offer this bag in a message" onPress={() => router.push('/write')} />
        <Text style={styles.subhead}>Volunteer shifts</Text>
        <Text style={styles.body}>Prefer giving time? Pick one shift for this visit.</Text>
        {SHIFTS.map((s) => (
          <Pressable key={s.id} onPress={() => { setShift(s.id); recordHistory('Volunteer shift: ' + s.label, 'shift', s.id, s.when + ' · ' + s.role); }} accessibilityRole="button"
            style={[styles.itemCard, shiftId === s.id && styles.itemOn]}>
            <View style={{ flex: 1 }}><Text style={styles.itemLabel}>{s.label}</Text><Text style={styles.body}>{s.when} · {s.role}</Text></View>
            {shiftId === s.id ? <Text style={styles.chosenTag}>CHOSEN</Text> : null}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.marigoldSoft, borderRadius: 28, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: palette.marigold },
  bannerText: { ...type.bodyStrong, color: palette.marigoldDeep },
  summary: { flexDirection: 'row', gap: 14, alignItems: 'center', backgroundColor: palette.paper, borderRadius: 28, padding: 18, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  bigNum: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 30, color: palette.forest },
  subhead: { ...type.subtitle, color: palette.ink, marginTop: 20, marginBottom: 6 },
  body: { ...type.body, color: palette.body, marginTop: 4 },
  itemCard: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: palette.paper, borderRadius: 28, padding: 16, marginTop: 10, borderWidth: 1, borderColor: palette.line },
  itemOn: { borderColor: palette.forest, borderWidth: 2, backgroundColor: palette.forestSoft },
  tick: { width: 34, height: 34, borderRadius: 17, backgroundColor: palette.surfaceSoft, alignItems: 'center', justifyContent: 'center' },
  tickOn: { backgroundColor: palette.forest },
  tickText: { fontSize: 16, fontWeight: '800', color: palette.forestDeep },
  itemLabel: { ...type.bodyStrong, color: palette.ink },
  chosenTag: { ...type.label, color: palette.forest },
  gap: { height: 12 },
});
