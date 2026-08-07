// @ts-check
import { defineConfig } from 'astro/config';

// ci.squadri.me — served at the domain root (see public/CNAME).
export default defineConfig({
  site: 'https://ci.squadri.me',
  trailingSlash: 'ignore',
});
