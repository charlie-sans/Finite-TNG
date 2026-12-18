// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // The whole site is static HTML — there are no server routes left
  // (admin now lives at admin.finite.ovh), so no adapter is needed.
  output: 'static'
});
