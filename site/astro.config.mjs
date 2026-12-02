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
            './src/styles/',
            '../tools/',
            ],
        },
        },
        transformer: 'lightningcss',
    },
    build: {
        cssMinify: 'lightningcss',
        cssTarget: [
        'chrome120',
        'edge120',
        'firefox121',
        'safari17',
        'ios17',
        ],
    },
    },

  site: 'https://www.heliumui.com',
	integrations: [
		sitemap(),
	],
});