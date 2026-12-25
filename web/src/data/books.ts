import type { ImageMetadata } from 'astro';
import gradeRrr from '../assets/books/grade-rrr.png';
import gradeRr from '../assets/books/grade-rr.png';
import gradeR from '../assets/books/grade-r.png';

// Values Education kitap setleri. Her sette 8 kitap var.
// Kapağı yenilemek için src/assets/books/ içindeki dosyayı aynı adla değiştirin.
export const bookSets: { grade: string; age: string; color: string; cover: ImageMetadata; alt: string }[] = [
  { grade: 'Grade RRR', age: 'For 4 years and above', color: '#6F5F9C', cover: gradeRrr, alt: 'Cover of Values Education Set, Book 1, for 4 years and above: a camel caravan walking to a small town under a crescent moon' },
  { grade: 'Grade RR', age: 'For 5 years and above', color: '#C2185B', cover: gradeRr, alt: 'Cover of Values Education Set, Book 1, for 5 years and above: a boy praying near a mosque' },
  { grade: 'Grade R, at our sister school', age: 'For 6 years and above', color: '#087A59', cover: gradeR, alt: 'Cover of Values Education Set, Book 7, for 6 years and above: the Kaaba, a camel and palm trees' },
];
export const booksPerSet = 8;
