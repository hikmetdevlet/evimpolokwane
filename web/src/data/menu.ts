export interface MenuMeal {
  label: string;
  items: string;
}

export interface MenuDay {
  day: string;
  meals: MenuMeal[];
}

const placeholder: MenuMeal[] = [
  { label: '[Meal]', items: '[Menu items – to be written by the school]' },
  { label: '[Meal]', items: '[Menu items – to be written by the school]' },
];

export const menu = {
  weekOf: '[Week of – date]',
  // PDF'i web/public/downloads/ içine koyup yolunu yazın, örn. '/downloads/evim-menu.pdf'
  pdf: undefined as string | undefined,
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(
    (day): MenuDay => ({ day, meals: placeholder }),
  ),
};