// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.evimpreschoolspolokwane.com', // TODO: gerçek alan adınız
  integrations: [sitemap()],
  // Eski adresler yeni yerlerine yönlenir
  redirects: {
    '/programs': '/programmes',
    '/downloads': '/admissions#documents',
  },
  vite: { plugins: [tailwindcss()] },
});
