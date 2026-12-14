import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { BasketRefresh, Chip, FadeIn, ScreenShell } from '@/components/ui';
import { BasketMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DEMO_NOTE, type Place } from '@/lib/types';

export function PlaceCard({ place, index, highlighted, onPress }: { place: Place; index: number; highlighted?: boolean; onPress?: () => void }) {
  const router = useRouter();
  const go = () => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); if (onPress) onPress(); else router.push({ pathname: '/detail', params: { id: place.id } } as never); };
  return (
    <FadeIn index={index}>
      <Pressable onPress={go} accessibilityRole="button" accessibilityLabel={place.name} style={[styles.card, highlighted && styles.cardHighlighted]}>
        <View style={styles.cardHead}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{place.name}</Text>
            <Text style={styles.cardMeta}>{place.kind === 'fridge' ? 'Community fridge' : 'Food pantry'} · {place.area} · {place.distance}</Text>
          </View>
          <View style={[styles.pill, { backgroundColor: place.openNow ? palette.okSoft : palette.warnSoft }]}>
            <Text style={[styles.pillText, { color: place.openNow ? palette.ok : palette.warn }]}>{place.openNow ? 'Open now' : 'Check hours'}</Text>
          </View>
        </View>
        <Text style={styles.cardBody}>{place.hours}</Text>
        <Text style={styles.needs}>Most needed: {place.needs.join(', ')}</Text>
        <View style={styles.demoRow}><Text style={styles.demoTag}>DEMO</Text></View>
      </Pressable>
    </FadeIn>
  );
}

export default function BoardScreen() {
  const { places, focusPlaceId, setFocusPlace } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth, twoPane } = useResponsive();
  const [filter, setFilter] = useState<'all' | 'pantry' | 'fridge'>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  type ScrollHandle = { scrollTo: (opts: { y: number; animated?: boolean }) => void };
  const scrollRef = useRef<ScrollHandle | null>(null);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  useEffect(() => { if (focusPlaceId) { scrollRef.current?.scrollTo({ y: 0, animated: true }); } }, [focusPlaceId]);
  const shown = useMemo(() => places.filter((p) => filter === 'all' || p.kind === filter), [places, filter]);
  const openCount = useMemo(() => places.filter((p) => p.openNow).length, [places]);
  const selected = useMemo(() => places.find((p) => p.id === (selectedId ?? focusPlaceId)) ?? null, [places, selectedId, focusPlaceId]);
  const list = (
    <>
      {shown.length === 0 ? (
        <View style={styles.empty}><Text style={styles.emptyTitle}>Nothing on the board here yet</Text><Text style={styles.cardBody}>Try another filter, or check back after the next restock.</Text></View>
      ) : shown.map((p, i) => (
        <PlaceCard key={p.id} place={p} index={i} highlighted={focusPlaceId === p.id}
          onPress={twoPane ? () => { setSelectedId(p.id); setFocusPlace(p.id); } : undefined} />
      ))}
    </>
  );
  const detailPane = selected ? (
    <View style={[styles.card, styles.pane]}>
      <Text style={styles.cardTitle}>{selected.name}</Text>
      <Text style={styles.cardMeta}>{selected.kind === 'fridge' ? 'Community fridge' : 'Food pantry'} · {selected.area} · {selected.distance} · DEMO</Text>
      <Text style={styles.cardBody}>{selected.hours}</Text>
      <Text style={styles.cardBody}>{selected.note}</Text>
      <Text style={styles.needs}>Most needed: {selected.needs.join(', ')}</Text>
      <Pressable onPress={() => router.push({ pathname: '/detail', params: { id: selected.id } } as never)} accessibilityRole="button" style={styles.paneLink}>
        <Text style={styles.paneLinkText}>Open full details</Text>
      </Pressable>
    </View>
  ) : (
    <View style={[styles.card, styles.pane]}><Text style={styles.cardBody}>Pick a place on the board to see it here.</Text></View>
  );
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView ref={scrollRef as never} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.forest} />}
          contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.kicker}>FOODBRIDGE · COMMUNITY BOARD</Text>
              <Text style={styles.hero}>No one eats alone.</Text>
              <Text style={styles.intro}>Nearby pantries and community fridges, what each one needs most, and simple ways to help or be helped.</Text>
            </View>
            <BasketRefresh active={refreshing} onPress={onRefresh} />
          </View>
          <View style={styles.countStrip}>
            <View style={styles.countCell}><Text style={styles.countNum}>{places.length}</Text><Text style={styles.countLabel}>places nearby</Text></View>
            <View style={styles.countCell}><Text style={styles.countNum}>{openCount}</Text><Text style={styles.countLabel}>open now</Text></View>
            <View style={styles.countCell}><BasketMark size={34} fill={refreshing ? 1 : 0.5} /><Text style={styles.countLabel}>basket refresh</Text></View>
          </View>
          <Text style={styles.demoNote}>{DEMO_NOTE}</Text>
          <View style={styles.chipRow}>
            <Chip label="All places" selected={filter === 'all'} onPress={() => setFilter('all')} />
            <Chip label="Pantries" selected={filter === 'pantry'} onPress={() => setFilter('pantry')} />
            <Chip label="Fridges" selected={filter === 'fridge'} onPress={() => setFilter('fridge')} />
          </View>
          {focusPlaceId ? <Text style={styles.highlightNote}>Highlighted from your history below. Tap a card for full details.</Text> : null}
          {twoPane ? (
            <View style={styles.twoPane}><View style={{ flex: 1 }}>{list}</View><View style={{ flex: 1 }}>{detailPane}</View></View>
          ) : list}
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  heroRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  kicker: { ...type.label, color: palette.marigoldDeep },
  hero: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 40, lineHeight: 46, color: palette.forestDeep, marginTop: 6 },
  intro: { ...type.body, color: palette.body, marginTop: 8 },
  countStrip: { flexDirection: 'row', gap: 10, marginTop: 18 },
  countCell: { flex: 1, backgroundColor: palette.paper, borderRadius: 28, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: palette.line, ...shadows.card },
  countNum: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 30, color: palette.forest },
  countLabel: { ...type.caption, color: palette.inkSoft, textAlign: 'center', marginTop: 2 },
  demoNote: { ...type.caption, color: palette.inkSoft, marginTop: 14, lineHeight: 17 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 14 },
  highlightNote: { ...type.bodyStrong, color: palette.marigoldDeep, marginTop: 6 },
  card: { backgroundColor: palette.paper, borderRadius: 28, padding: 18, marginTop: 14, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  cardHighlighted: { borderColor: palette.marigold, borderWidth: 2 },
  cardHead: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  cardTitle: { ...type.subtitle, color: palette.ink },
  cardMeta: { ...type.caption, color: palette.inkSoft, marginTop: 3 },
  cardBody: { ...type.body, color: palette.body, marginTop: 8 },
  needs: { ...type.bodyStrong, color: palette.forest, marginTop: 8 },
  pill: { borderRadius: 999, paddingVertical: 5, paddingHorizontal: 11 },
  pillText: { fontSize: 11, fontWeight: '800' },
  demoRow: { marginTop: 10 },
  demoTag: { ...type.label, color: palette.marigoldDeep },
  empty: { backgroundColor: palette.paper, borderRadius: 28, padding: 20, marginTop: 14 },
  emptyTitle: { ...type.subtitle, color: palette.ink },
  twoPane: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  pane: { marginTop: 14 },
  paneLink: { marginTop: 12, minHeight: 44, justifyContent: 'center' },
  paneLinkText: { ...type.bodyStrong, color: palette.forest },
});
