// Okulun bütün iletişim bilgileri burada. Bir yeri değiştirince bütün site güncellenir.
export const site = {
  name: 'Evim Preschool Polokwane',
  shortName: 'Evim Preschool',
  tagline: 'My Home of Learning',

  announcement: 'Registration for 2027 is now open', // boş bırakılırsa ('') duyuru gizlenir

  phone: '064 754 9293',
  phoneLink: '+27647549293',
  whatsapp: '27647549293',
  email: 'polokwane@evimpreschools.co.za',

  street: '24 Jaipur Avenue',
  suburb: 'Nirvana',
  city: 'Polokwane',
  country: 'South Africa',

  // Kurum bilgileri, sayfanın altında görünür. Numaralar boşsa ('') gizlenir.
  about: 'We are a non-profit organisation (NGO) caring for children aged 2 to 5 in Polokwane.',
  npoNumber: '', // örn. '123-456 NPO'
  emisNumber: '',

  // POPIA: Bilgi Sorumlusu (Information Officer). Adı yazınca gizlilik sayfasında görünür.
  informationOfficer: '',

  hours: 'Monday to Friday, 7:00 to 17:00',
  visitTimes: ['9:00 to 11:00', '16:00 to 18:00'], // okul ziyareti için tercih edilen saatler
  opens: '07:00', // Google için, saat:dakika
  closes: '17:00',
};

export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.street} ${site.city}`)}`;

// Menü adları. Yalnızca label'ı değiştirin, adresler (href) aynı kalsın.
export const nav = [
  { label: 'Our Story', href: '/about' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Values Education', href: '/values-education' },
  { label: 'Thinking Skills', href: '/thinking-skills' },
  { label: 'Our Kitchen', href: '/meals' },
  { label: 'Our Spaces', href: '/facilities' },
  { label: 'Parents’ Corner', href: '/parents' },
  { label: 'Fees', href: '/admissions' },
];
