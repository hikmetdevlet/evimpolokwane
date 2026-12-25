import type { ImageMetadata } from 'astro';
import dot from '../assets/books/tuzder/dot.webp';
import paint from '../assets/books/tuzder/paint.webp';
import draw from '../assets/books/tuzder/draw.webp';
import cube from '../assets/books/tuzder/cube.webp';
import find from '../assets/books/tuzder/find.webp';
import solve from '../assets/books/tuzder/solve.webp';
import coordinate from '../assets/books/tuzder/coordinate.webp';
import matrix from '../assets/books/tuzder/matrix.webp';
import algorithm from '../assets/books/tuzder/algorithm.webp';

// TÜZDER kitap serisi: 3 seviye, 9 kitap. Bilgiler kitapların kapağından ve giriş sayfasından alındı.
export const thinkingLevels: { name: string; skills: string; text: string; color: string; books: { name: string; cover: ImageMetadata }[] }[] = [
  {
    name: 'Level 1', skills: 'Drawing and hand-eye coordination', color: '#D2231A',
    text: 'Children copy, draw and colour. A picture grows one small step at a time, until a few lines become a fish.',
    books: [{ name: 'Dot', cover: dot }, { name: 'Paint', cover: paint }, { name: 'Draw', cover: draw }],
  },
  {
    name: 'Level 2', skills: 'Attention and problem solving', color: '#F5B82E',
    text: 'Children look closely and try different ways: finding the piece that fits, or leading a snail out of a maze.',
    books: [{ name: 'Cube', cover: cube }, { name: 'Find', cover: find }, { name: 'Solve', cover: solve }],
  },
  {
    name: 'Level 3', skills: 'Logic, reasoning and strategy', color: '#087A59',
    text: 'Children use clues to find a place on a grid, and follow a set of steps from start to finish.',
    books: [{ name: 'Coordinate', cover: coordinate }, { name: 'Matrix', cover: matrix }, { name: 'Algorithm', cover: algorithm }],
  },
];

export const thinkingSkills = ['Attention', 'Memory', 'Logical reasoning', 'Problem solving', 'Drawing and copying', 'Visual perception', 'Spatial thinking'];

// Kitabın arka kapağında yazan onaylar
export const endorsements = [
  { verb: 'Recommended by', name: 'The International Centre for Innovation in Education (ICIE)', text: 'The whole set of nine books carries its recommendation.', icon: 'check', ribbon: '#D2231A' },
  { verb: 'Approved by', name: 'Yıldız Technical University, Faculty of Education', text: 'Approved in 2019 for contributing to children’s thinking skills.', icon: 'cap', ribbon: '#167C85' },
];

// "This is not a book!" bölümü: arka kapaktaki bilgilerin sade hâli
export const benefits = [
  { title: 'Solve problems', text: 'Look at a puzzle, try an idea, change it and try again.', color: '#D2231A' },
  { title: 'Discover their talents', text: 'Drawing, patterns, mazes and logic give every child something to shine at.', color: '#F5B82E' },
  { title: 'Grow at their own pace', text: 'Small steps support each child’s individual progress.', color: '#38B8C0' },
  { title: 'Get ready for school', text: 'Attention and clear thinking help children to follow their lessons.', color: '#087A59' },
];

export const seriesFacts = [
  { name: 'At Evim', value: 'For children aged 4 and 5, twice a week' },
  { name: 'The series', value: 'Nine books in three levels' },
  { name: 'Method', value: 'TÜZDER Education Method: children grow in small, steady steps' },
  { name: 'Languages', value: 'English and Turkish' },
  { name: 'Publisher', value: 'TÜZDER Yayınları, Türkiye' },
];
