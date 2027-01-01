import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://cv.ivanbarlem.com',
  // Astro 7 drops the spaces between elements on separate lines by default.
  compressHTML: true,
  // The default CSS minifier of Vite 8 drops fallbacks such as `width: fit-content`,
  // which clips the key caps of the command palette.
  vite: { build: { cssMinify: false } },
});
