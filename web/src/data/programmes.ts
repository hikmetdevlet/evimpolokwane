export const options = [
  { name: 'Half day', time: '7:00 to 12:30', start: 0, width: 55, bar: 'bg-sun' },
  { name: 'Full day', time: '7:00 to 17:00', start: 0, width: 100, bar: 'bg-green' },
  { name: 'Aftercare', time: 'from 14:00', start: 70, width: 30, bar: 'bg-teal' },
];

// ages: yaş aralığı belli olunca yazın, örn. '2 to 3 years'. Boşken sitede görünmez.
export const levels = [
  { name: 'Play Group', text: 'Where it begins', ages: '', color: '#F5B82E' },
  { name: 'Grade RRR', text: 'The middle years of preschool', ages: '', color: '#38B8C0' },
  { name: 'Grade RR', text: 'Ready for what comes next', ages: '', color: '#D2231A' },
  { name: 'Our sister school', text: 'Grade R to Grade 12, on a separate campus', ages: '', color: '#087A59' },
];

// Oynadığınız TÜZDER oyunları. Örn. { name: 'Oyunun adı', text: 'Neyi geliştirdiği' }. Boşken sitede görünmez.
export const games: { name: string; text: string }[] = [];
