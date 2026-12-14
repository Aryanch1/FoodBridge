import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard, HubHeader, ScreenShell } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

const QA = [
  { q: 'Is asking for food help something to feel bad about?', a: 'No. Pantries and fridges exist because neighbours set them up for exactly this. Everyone needs help sometimes, and giving help later, in any small way, is how the board keeps going.' },
  { q: 'Are these real places?', a: 'Not yet. Every listing on this board is demo data, labelled DEMO, so you can see how FoodBridge works. Always check a real pantry or fridge directly for hours and stock before you travel.' },
  { q: 'What should I put in a donation bag?', a: 'Start with the Bag tab: staples, tinned goods, long life milk and dignity items like soap and period products are what pantries ask for most. Unopened, in date items are easiest to share.' },
  { q: 'Does FoodBridge send my message?', a: 'Never. The message writer only drafts. You copy, edit and send it yourself, in your own words, wherever you choose.' },
  { q: 'How do volunteer shifts work?', a: 'Pick a shift on a place page or the Bag tab. The pick lasts for this visit and is saved in your history so you can find it again. In a live board you would confirm the shift with the place directly.' },
];
export default function HelpScreen() {
  const { pad, contentMaxWidth } = useResponsive();
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Help" />
        <Text style={styles.finePrint}>{DISCLAIMER}</Text>
        {QA.map((item) => (
          <View key={item.q} style={styles.gapWrap}><GlassCard><Text style={styles.q}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>
        ))}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  q: { ...type.subtitle, color: palette.ink },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  finePrint: { ...type.caption, color: palette.inkLight, marginBottom: 6, lineHeight: 17 },
  gapWrap: { marginTop: 12 },
});
