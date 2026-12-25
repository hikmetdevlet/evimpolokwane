// 2027 ücretleri. Kaynak: public/downloads/fee-structure.pdf. Ücret değişince ikisini birlikte güncelleyin.
export const feeYear = 2027;
export const monthly = [
  { name: 'Half day', price: 'R1 500', time: '7:00 to 12:30', meals: 'Breakfast and one snack included' },
  { name: 'Full day', price: 'R1 750', time: '7:00 to 17:00', meals: 'Breakfast, lunch and two snacks included' },
  { name: 'Aftercare', price: 'R850', time: 'From 14:00', meals: '' },
];
export const onceOff = [
  { name: 'Registration', price: 'R750' },
  { name: 'School uniform', price: 'R1 000' },
  { name: 'Textbooks', price: 'R750' },
];
export const onceOffTotal = 'R2 500';
export const bring = ['Birth certificate of the child', 'Copy of the child’s clinic or health card', 'Passport-size photos of the child', 'Copy of the parent’s or caregiver’s ID', 'Three-month bank statement'];
