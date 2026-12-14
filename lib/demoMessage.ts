import type { MessageKind, MessageResult } from './types';
/**
 * FoodBridge on-device demo message writer. Mirrors the Python
 * backend (api/message.py) so the app works fully offline. Drafts
 * are honest, rule based and labelled DEMO: kind, dignified wording
 * for asking for help, saying thank you, or offering a donation,
 * shaped by the place, the items and a short personal note.
 */
export interface MessageInput {
  kind: MessageKind;
  placeName?: string;
  items?: string[];
  note?: string;
  name?: string;
}
function clean(v: string | undefined, fallback: string): string {
  const t = (v ?? '').trim();
  return t.length > 0 ? t : fallback;
}
export function buildDemoMessage(input: MessageInput): MessageResult {
  const place = clean(input.placeName, 'the community pantry');
  const items = (input.items ?? []).map((i) => i.trim()).filter((i) => i.length > 0);
  const itemLine = items.length > 0 ? items.join(', ') : '';
  const note = clean(input.note, '');
  const name = clean(input.name, '');
  const sign = name ? '\n\nWith thanks,\n' + name : '';
  let message: string;
  let tips: string[];
  if (input.kind === 'thanks') {
    message = 'Hello ' + place + ' team,\n\nThank you for the warm welcome and the food parcel this week. It made a real difference to our table, and nobody made us feel small for asking. That kindness stays with a person.' + (note ? '\n\n' + note : '') + sign;
    tips = ['Send it soon, while the visit is fresh in mind.', 'Name one specific thing that helped, it lifts the volunteers.', 'You never owe anyone your story in exchange for food.'];
  } else if (input.kind === 'offer') {
    message = 'Hello ' + place + ' team,\n\nI would like to donate a bag of groceries' + (itemLine ? ' including ' + itemLine : '') + '. Could you tell me the best time to drop it off, and whether anything else is more needed right now? Happy to swap items if another list helps more.' + (note ? '\n\n' + note : '') + sign;
    tips = ['Check the use by dates before you pack the bag.', 'Ask what is most needed, pantries often have plenty of one staple and none of another.', 'Unopened items in original packaging are easiest for a pantry to share.'];
  } else {
    message = 'Hello ' + place + ' team,\n\nI am writing to ask whether I could collect a food parcel this week. Things are tight at the moment and a parcel would help us get through to payday. Please let me know what I should bring, and whether I need a referral or can simply come along.' + (note ? '\n\n' + note : '') + '\n\nThank you for running a place where asking feels safe.' + sign;
    tips = ['Asking for food help is ordinary, pantries exist for exactly this.', 'Ask about hours, referrals and what to bring, so the trip is not wasted.', 'If this place cannot help, ask them who nearby can, they usually know.'];
  }
  return { message, tips, source: 'demo' };
}
