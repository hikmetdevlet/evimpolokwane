import { getCollection, type CollectionEntry } from 'astro:content';

export type Activity = CollectionEntry<'activities'>;

export const areas = [
  { id: 'think', label: 'Thinking', tint: 'bg-[#DCE6F6]', pill: 'bg-[#2F5FA8]' },
  { id: 'values', label: 'Values', tint: 'bg-blush', pill: 'bg-red' },
  { id: 'play', label: 'Learn & Play', tint: 'bg-sky', pill: 'bg-teal-dark' },
  { id: 'kitchen', label: 'Our Kitchen', tint: 'bg-butter', pill: 'bg-[#B3541E]' },
  { id: 'garden', label: 'Garden', tint: 'bg-mint', pill: 'bg-green' },
  { id: 'create', label: 'Create', tint: 'bg-[#E3DDF1]', pill: 'bg-[#6F5F9C]' },
] as const;

export const areaOf = (activity: Activity) => areas.find((a) => a.id === activity.data.area)!;
export const agesOf = ({ data }: Activity) => (data.ageFrom === data.ageTo ? `Age ${data.ageFrom}` : `Ages ${data.ageFrom} to ${data.ageTo}`);

// Taslaklar yalnızca kendi bilgisayarınızda görünür.
export async function getActivities(): Promise<Activity[]> {
  const list = await getCollection('activities', ({ data }) => import.meta.env.DEV || !data.draft);
  return list.sort((a, b) => a.data.title.localeCompare(b.data.title));
}
