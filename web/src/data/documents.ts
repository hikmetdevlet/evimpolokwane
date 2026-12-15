export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  category: 'admissions' | 'fees' | 'policies';
  // PDF'i web/public/downloads/ klasörüne koyun ve buraya yolunu yazın, örn. '/downloads/evim-application-form.pdf'
  // Boş bırakılırsa kartta "Coming soon" görünür.
  file?: string;
}

export const categories = [
  { id: 'admissions', label: 'Admissions' },
  { id: 'fees', label: 'Fees' },
  { id: 'policies', label: 'Policies' },
] as const;

export const documents: DocumentItem[] = [
  {
    id: 'application-form',
    title: 'Application Form',
    description: '[Description – to be confirmed by the school]',
    category: 'admissions',
    file: undefined,
  },
  {
    id: 'fee-schedule',
    title: 'Fee Schedule',
    description: '[Description – to be confirmed by the school]',
    category: 'fees',
    file: undefined,
  },
  {
    id: 'code-of-conduct',
    title: 'Code of Conduct',
    description: '[Description – to be confirmed by the school]',
    category: 'policies',
    file: undefined,
  },
];