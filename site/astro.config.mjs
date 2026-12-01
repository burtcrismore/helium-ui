// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  devToolbar: {
      enabled: false
	},

  vite: {
      css: {
          preprocessorOptions: {
              scss: {
                  loadPaths: [
                      './src/helium/scss/mixins/',
                      './src/styles/',
                      '../tools/'
                  ],
              }
          },
          transformer: "lightningcss",
      }
	},

  site: 'https://www.heliumui.com',
	integrations: [
		sitemap(),
	],
});