// Menüyü buradan değiştirin. Sıra: kahvaltı, kuşluk, öğle, ikindi.
export const mealTimes = ['Breakfast', 'Mid-morning snack', 'Lunch', 'Afternoon snack'] as const;

export const menu = {
  weeks: [
    {
      title: 'Week 1',
      days: [
        { day: 'Monday', items: ['Oats with milk & banana', 'Plain yoghurt with seasonal fruit', 'Chicken, brown rice & mixed vegetables', 'Fruit slices'] },
        { day: 'Tuesday', items: ['Toast with egg & tomato', 'Apple or pear slices with yoghurt', 'Lentil & vegetable stew with bread', 'Cheese with crackers'] },
        { day: 'Wednesday', items: ['Maize porridge with fruit', 'Crackers with cheese & cucumber', 'Pilchard in tomato with pap & spinach', 'Yoghurt with fruit'] },
        { day: 'Thursday', items: ['Whole-grain bread with peanut butter', 'Banana-oat muffin with yoghurt', 'Lean beef & bean stew with brown rice', 'Fruit with whole-grain crackers'] },
        { day: 'Friday', items: ['Vegetable egg muffins with a roll & fruit', 'Carrot & cucumber sticks with hummus', 'Chicken & vegetable pasta', 'Yoghurt with fruit'] },
      ],
    },
    {
      title: 'Week 2',
      days: [
        { day: 'Monday', items: ['Yoghurt with oats & fruit', 'Toast fingers with avocado', 'Baked fish with sweet potato & broccoli', 'Fruit slices'] },
        { day: 'Tuesday', items: ['Scrambled eggs with toast & tomato', 'Seasonal fruit with cheese', 'Chickpea & vegetable curry with rice', 'Veggie sticks with hummus'] },
        { day: 'Wednesday', items: ['Cheese toastie with tomato', 'Yoghurt with pear & oats', 'Lean beef mince with spaghetti', 'Fruit with yoghurt'] },
        { day: 'Thursday', items: ['Porridge with milk & stewed apple', 'Crackers with hummus & cucumber', 'Sugar bean & vegetable stew with bread', 'Cheese with crackers'] },
        { day: 'Friday', items: ['Banana-oat pancakes with yoghurt & fruit', 'Fruit skewers with yoghurt dip', 'Chicken & vegetable stew with samp & beans', 'Fruit with yoghurt'] },
      ],
    },
  ],
};

// Yemeğin adına bakıp ona uygun tabak çizimini seçer.
const dishes: [string, RegExp][] = [
  ['fish', /fish|pilchard/i],
  ['pasta', /pasta|spaghetti/i],
  ['egg', /^(toast with egg|scrambled)/i],
  ['muffin', /muffin|pancake/i],
  ['stew', /stew with (bread|samp)|curry/i],
  ['rice', /rice/i],
  ['sticks', /sticks/i],
  ['crackers', /cracker|cheese$/i],
  ['toast', /toast|bread/i],
  ['porridge', /oats|porridge/i],
  ['fruit', /^(fruit|apple|seasonal)/i],
];
export const dishFor = (meal: string) => dishes.find(([, test]) => test.test(meal))?.[0] ?? 'yoghurt';
