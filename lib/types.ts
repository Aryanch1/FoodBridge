import Constants from 'expo-constants';

export type PlaceKind = 'pantry' | 'fridge';
export interface Place {
  id: string; name: string; kind: PlaceKind; area: string; distance: string;
  hours: string; openNow: boolean; needs: string[]; note: string; isDemo: boolean;
}
export type HistoryKind = 'place' | 'bag' | 'shift' | 'message';
export interface HistoryEntry {
  id: string; at: number; title: string; kind: HistoryKind;
  refId: string | null; detail: string | null; items: string[] | null;
}
export type MessageKind = 'help' | 'thanks' | 'offer';
export interface MessageResult { message: string; tips: string[]; source: 'live' | 'demo'; }

export const DISCLAIMER = 'FoodBridge shows demo community listings so you can see how the board works. Always check a pantry or fridge directly for current hours, stock and rules before you travel or donate. If you need food urgently, contact a local food bank or community helpline in your area.';
export const DEMO_NOTE = 'All places on this board are demo listings, labelled DEMO. They show the shape of a real community board and are not real addresses to visit.';
export const MESSAGE_KINDS: { id: MessageKind; label: string }[] = [
  { id: 'help', label: 'Ask for help' },
  { id: 'thanks', label: 'Say thank you' },
  { id: 'offer', label: 'Offer a donation' },
];
export interface BagItem { id: string; label: string; why: string; }
export const BAG_ITEMS: BagItem[] = [
  { id: 'rice', label: 'Rice or pasta', why: 'Filling staples that stretch across many meals.' },
  { id: 'beans', label: 'Beans or lentils (tinned or dried)', why: 'Protein that keeps well and cooks simply.' },
  { id: 'veg', label: 'Tinned vegetables or tomatoes', why: 'Makes a plain staple into a real meal.' },
  { id: 'fruit', label: 'Tinned fruit', why: 'A treat many food parcels rarely include.' },
  { id: 'milk', label: 'Long life milk or plant milk', why: 'Breakfast and tea are hard without it.' },
  { id: 'cereal', label: 'Cereal or oats', why: 'Easy breakfasts for kids and early shifts.' },
  { id: 'oil', label: 'Cooking oil', why: 'Small bottle, used in almost every meal.' },
  { id: 'toiletries', label: 'Soap, toothpaste, period products', why: 'Dignity items pantries run out of first.' },
  { id: 'baby', label: 'Nappies or baby food', why: 'Expensive essentials for young families.' },
  { id: 'tea', label: 'Tea, coffee or sugar', why: 'A small comfort that means a lot.' },
];
export interface Shift { id: string; label: string; when: string; role: string; }
export const SHIFTS: Shift[] = [
  { id: 'sat-am', label: 'Saturday morning sort', when: 'Sat 9 AM to 12 PM', role: 'Sort donations and stock shelves' },
  { id: 'sat-pm', label: 'Saturday welcome desk', when: 'Sat 12 PM to 3 PM', role: 'Welcome neighbours and hand out parcels' },
  { id: 'wed-eve', label: 'Wednesday fridge restock', when: 'Wed 5 PM to 7 PM', role: 'Restock the community fridge and check dates' },
  { id: 'sun-drive', label: 'Sunday collection drive', when: 'Sun 10 AM to 1 PM', role: 'Collect surplus food from local shops' },
];
export function timeLabel(at: number): string {
  const d = new Date(at); const h24 = d.getHours(); const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return h + ':' + m + ' ' + (h24 >= 12 ? 'PM' : 'AM');
}
export function dateLabel(at: number): string {
  return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
export const appVersionLabel: string = Constants.expoConfig?.version ?? '1.0.0';
