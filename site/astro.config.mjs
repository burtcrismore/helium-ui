// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import purgecss from 'astro-purgecss';

const globalScriptPath = fileURLToPath(
	new URL('./src/scripts/scripts.js', import.meta.url)
).replaceAll('\\', '/');

/** @type {Array<[RegExp, string]>} */
const assetDirectories = [
	[/\.css$/i, 'styles'],
	[/\.(?:aac|flac|m4a|mp3|oga|ogg|opus|wav)$/i, 'assets/audio'],
	[/\.(?:csv|docx?|pdf|pptx?|txt|xlsx?)$/i, 'assets/documents'],
	[/\.(?:eot|otf|ttf|woff2?)$/i, 'assets/fonts'],
	[/\.ico$/i, 'assets/icons'],
	[/\.(?:apng|avif|bmp|gif|jpe?g|png|svg|tiff?|webp)$/i, 'assets/images'],
	[/\.(?:m4v|mov|mp4|ogv|webm)$/i, 'assets/videos']
];

/** @type {NonNullable<import('rolldown').OutputOptions['assetFileNames']>} */
const assetFileNames = ({ names }) => {
	const name = names[0] ?? '';
	const pageStyle = /^(.+)@_@astro\.css$/i.exec(name);

	if (pageStyle) {
		return `styles/${pageStyle[1]}.[hash:8][extname]`;
	}

	const directory = assetDirectories.find(([pattern]) => pattern.test(name))?.[1] ?? 'assets';

	return `${directory}/[name].[hash:8][extname]`;
};

// https://astro.build/config
export default defineConfig({
	devToolbar: {
		enabled: false
	},
	build: {
		// astro-purgecss rehashes stylesheets in Astro's configured assets directory.
		assets: 'styles',
		inlineStylesheets: 'never',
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
			rolldownOptions: {
				output: { assetFileNames },
			},
		},
		environments: {
			prerender: {
				build: {
					rolldownOptions: {
						output: {
							assetFileNames,
							codeSplitting: {
								groups: [
									{ name: 'styles', test: /[\\/]src[\\/]styles[\\/]styles\.scss(?:\?.*)?$/ },
									{ name: 'button', test: /[\\/]src[\\/]styles[\\/]components[\\/]_button\.scss(?:\?.*)?$/ },
									{ name: 'component-example', test: /[\\/]src[\\/]styles[\\/]examples[\\/]_component-example\.scss(?:\?.*)?$/ },
								],
							},
						},
					},
				},
			},
			client: {
				build: {
					rolldownOptions: {
						output: {
							assetFileNames,
							entryFileNames: ({ isEntry, moduleIds }) =>
								isEntry && moduleIds.some(id => id.replaceAll('\\', '/') === globalScriptPath)
									? 'scripts/scripts.[hash].js'
									: 'scripts/[name].[hash].js',
							chunkFileNames: 'scripts/[name].[hash].js',
						},
					},
				},
			},
		},
	},
	site: 'https://www.heliumui.com',
	integrations: [
		sitemap(),
		purgecss({
			dynamicAttributes: ['data-theme'],
			safelist: [
				'none',
				'svg-inline--fa',
				/^fa-/,
				/^content-block__accent(?:--(?:spectrum|ion|plasma|nebula|aurora|ember|inherit))?$/,
				'content-block__icon--brand-primary',
				'content-block__icon--brand-secondary',
				'content-block__icon--content-subtle',
				'content-block__icon--content-inverse',
			],
		}),
	],
});
