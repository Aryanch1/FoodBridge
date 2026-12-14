import type { Place } from './types';
/** Seeded demo places, clearly labelled DEMO in the app. Fictional names and areas: no real addresses. */
export function seedPlaces(): Place[] {
  return [
    { id: 'demo-p1', name: 'Riverside Community Pantry', kind: 'pantry', area: 'Riverside', distance: '0.4 miles', hours: 'Tue and Sat, 9 AM to 1 PM', openNow: true, needs: ['Rice or pasta', 'Tinned vegetables', 'Long life milk'], note: 'No referral needed. Bring a bag if you can.', isDemo: true },
    { id: 'demo-p2', name: 'Maple Street Fridge', kind: 'fridge', area: 'Maple Street', distance: '0.7 miles', hours: 'Open every day, 7 AM to 9 PM', openNow: true, needs: ['Fresh vegetables', 'Bread', 'Cooked meals (labelled and dated)'], note: 'Take what you need, leave what you can. Please label cooked food with the date.', isDemo: true },
    { id: 'demo-p3', name: 'Hilltop School Pantry', kind: 'pantry', area: 'Hilltop', distance: '1.1 miles', hours: 'Thu, 3 PM to 6 PM', openNow: false, needs: ['Cereal or oats', 'Tinned fruit', 'Nappies or baby food'], note: 'Open to all families, not only school families.', isDemo: true },
    { id: 'demo-p4', name: 'Station Road Fridge', kind: 'fridge', area: 'Station Road', distance: '1.3 miles', hours: 'Open every day, 6 AM to 10 PM', openNow: true, needs: ['Long life milk', 'Tea and coffee', 'Toiletries'], note: 'Fridge and dry cupboard side by side under the shelter.', isDemo: true },
    { id: 'demo-p5', name: 'Northgate Welcome Pantry', kind: 'pantry', area: 'Northgate', distance: '1.8 miles', hours: 'Mon, Wed and Fri, 10 AM to 2 PM', openNow: false, needs: ['Beans or lentils', 'Cooking oil', 'Period products'], note: 'A volunteer can sit with you for a tea while you choose.', isDemo: true },
    { id: 'demo-p6', name: 'Old Mill Community Fridge', kind: 'fridge', area: 'Old Mill', distance: '2.2 miles', hours: 'Open every day, 8 AM to 8 PM', openNow: true, needs: ['Rice or pasta', 'Tinned tomatoes', 'Soap and toothpaste'], note: 'Please take a photo of the shelves only, never of people.', isDemo: true },
  ];
}
