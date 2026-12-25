import { existsSync } from 'node:fs';
import { join } from 'node:path';

// PDF'i web/public/downloads/ klasörüne aşağıdaki adla koymanız yeterli:
// indirme düğmesi kendiliğinden çıkar. Dosya yoksa "Ask for it on WhatsApp" bağlantısı görünür.
const list = [
  { file: 'application-form.pdf', title: 'Admission form', text: 'Three pages to complete and sign.' },
  { file: 'fee-structure.pdf', title: 'Fee structure', text: 'All fees for 2027 on one page, to save or print.' },
  { file: 'code-of-conduct.pdf', title: 'Code of Conduct', text: 'How we work together as a school family.' },
];

export const documents = list.map((d) => ({
  ...d,
  href: existsSync(join(process.cwd(), 'public', 'downloads', d.file)) ? `/downloads/${d.file}` : undefined,
}));
