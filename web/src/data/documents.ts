import { existsSync } from 'node:fs';
import { join } from 'node:path';

// PDF'i web/public/downloads/ klasörüne aşağıdaki adla koymanız yeterli:
// indirme düğmesi kendiliğinden çıkar. Dosya yoksa "PDF coming soon" yazar.
const list = [
  { file: 'application-form.pdf', title: 'Application form', text: 'Everything we need to enrol your child.' },
  { file: 'fee-structure.pdf', title: 'Fee structure', text: 'Quality early education, within reach. All fees in one document.' },
  { file: 'code-of-conduct.pdf', title: 'Code of Conduct', text: 'How we work together as a school family.' },
];

export const documents = list.map((d) => ({
  ...d,
  href: existsSync(join(process.cwd(), 'public', 'downloads', d.file)) ? `/downloads/${d.file}` : undefined,
}));
