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

  hours: 'Monday to Friday, 7:00 to 17:30',
  opens: '07:00', // Google için, saat:dakika
  closes: '17:30',
};

export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.street} ${site.city}`)}`;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Values Education', href: '/values-education' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Meals', href: '/meals' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'About', href: '/about' },
];
