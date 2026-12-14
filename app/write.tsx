import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, BouncingDots, Chip, Field, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { fetchMessage } from '@/lib/ai';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { BAG_ITEMS, MESSAGE_KINDS, type MessageKind, type MessageResult } from '@/lib/types';

export default function WriteScreen() {
  const { places, bagItems, recordHistory } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [kind, setKind] = useState<MessageKind>('help');
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<MessageResult | null>(null);
  const place = places.find((p) => p.id === placeId) ?? null;
  const itemLabels = BAG_ITEMS.filter((i) => bagItems.includes(i.id)).map((i) => i.label);
  const build = async () => {
    setBusy(true);
    try {
      const r = await fetchMessage({ kind, placeName: place?.name, items: itemLabels, note, name });
      setResult(r);
      recordHistory('Message drafted: ' + MESSAGE_KINDS.find((k) => k.id === kind)?.label, 'message', place?.id ?? null, r.message.slice(0, 120));
    } finally { setBusy(false); }
  };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Write a message" />
        <Text style={styles.body}>A kind, dignified draft you can copy, edit and send yourself. FoodBridge never sends anything for you.</Text>
        <Text style={styles.fieldLabel}>WHAT KIND OF MESSAGE?</Text>
        <View style={styles.chipRow}>{MESSAGE_KINDS.map((k) => (<Chip key={k.id} label={k.label} selected={kind === k.id} onPress={() => setKind(k.id)} />))}</View>
        <Text style={styles.fieldLabel}>WHICH PLACE? (OPTIONAL)</Text>
        <View style={styles.chipRow}>
          <Chip label="No place yet" selected={placeId === null} onPress={() => setPlaceId(null)} />
          {places.map((p) => (<Chip key={p.id} label={p.name} selected={placeId === p.id} onPress={() => setPlaceId(p.id)} />))}
        </View>
        <Field label="Your name (optional)" placeholder="Sign the message" value={name} onChangeText={setName} />
        <Text style={styles.fieldLabel}>ANYTHING TO ADD? (OPTIONAL)</Text>
        <TextInput value={note} onChangeText={setNote} multiline placeholder="For example: I can collect on Saturday morning, or we are a family of four."
          placeholderTextColor={palette.inkLight} style={styles.noteInput} />
        {kind === 'offer' ? <Text style={styles.body}>Your current bag ({itemLabels.length} items) is included in an offer draft: {itemLabels.length ? itemLabels.join(', ') : 'bag is empty, the draft stays general'}.</Text> : null}
        {busy ? <BouncingDots /> : <PrimaryButton label="Draft my message" onPress={() => { void build(); }} />}
        {result ? (
          <View style={styles.card}>
            <View style={styles.resultHead}><Text style={styles.cardTitle}>Your draft</Text><Badge label={result.source === 'live' ? 'LIVE AI' : 'DEMO'} tone={result.source === 'live' ? 'live' : 'demo'} /></View>
            <Text style={styles.body}>{result.message}</Text>
            {result.tips.length ? (<><Text style={styles.subhead}>Worth knowing</Text>{result.tips.map((t) => (<Text key={t} style={styles.body}>• {t}</Text>))}</>) : null}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 7, marginTop: 14 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 4 },
  noteInput: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.line, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: palette.ink, minHeight: 84, textAlignVertical: 'top', marginBottom: 14 },
  card: { backgroundColor: palette.paper, borderRadius: 28, padding: 18, marginTop: 16, borderWidth: 1, borderColor: palette.line, ...shadows.card },
  cardTitle: { ...type.subtitle, color: palette.ink },
  resultHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  subhead: { ...type.subtitle, color: palette.ink, marginTop: 14 },
});
