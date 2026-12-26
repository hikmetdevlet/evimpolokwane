// Günlük program. kind: learn (öğrenme), play (oyun), food (yemek), care (tuvalet ve el yıkama)
export type Kind = 'learn' | 'play' | 'food' | 'care' | 'door';
export const routine: { from: string; to?: string; name: string; text?: string; kind: Kind }[] = [
  { from: '7:00', name: 'Doors open', kind: 'door' },
  { from: '8:00', to: '8:15', name: 'Morning ring', text: 'Greetings, songs, the weather and a chat about the day.', kind: 'learn' },
  { from: '8:15', to: '8:50', name: 'Classroom time', text: 'Educational and creative activities.', kind: 'learn' },
  { from: '8:50', to: '9:00', name: 'Toilet and hygiene', kind: 'care' },
  { from: '9:00', to: '9:30', name: 'Breakfast', kind: 'food' },
  { from: '9:30', to: '10:15', name: 'Outdoor play', text: 'Physical activities, games and free play.', kind: 'play' },
  { from: '10:15', to: '10:25', name: 'Toilet and handwashing', kind: 'care' },
  { from: '10:25', to: '11:05', name: 'Classroom time', text: 'Learning through play, creative activities and group work.', kind: 'learn' },
  { from: '11:05', to: '11:20', name: 'Snack', kind: 'food' },
  { from: '11:20', to: '11:45', name: 'Indoor free play', text: 'Puzzles, blocks, imaginative play and quiet activities.', kind: 'play' },
  { from: '11:45', to: '12:00', name: 'Toilet and getting ready for lunch', kind: 'care' },
  { from: '12:00', to: '12:30', name: 'Lunch', text: 'Included in the full-day fee.', kind: 'food' },
  { from: '12:30', name: 'Half day ends', text: 'Full-day children stay until 17:00, with an afternoon snack.', kind: 'door' },
];
