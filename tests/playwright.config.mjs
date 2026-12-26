// The tests: npx playwright test, in this folder (the README says how to set them up)
//   npx playwright test --project=domains    just one, or one of Stratigraphy's places: --project=yukon
import fs from 'node:fs';
import { defineConfig } from '@playwright/test';

const SLUG = 'geology', ADDRESS = `http://localhost:8174/${SLUG}/`;
const pagesIn = folder => fs.readdirSync(folder).filter(name => fs.existsSync(`${folder}/${name}/manifest.webmanifest`));  // every folder that's a page of its own
const at = (name, testMatch, folder) => ({ name, testMatch, use: { baseURL: `${ADDRESS}${folder}` } });
const SITE = '.site';  // a copy of raiwet.github.io: the shared files and the test kit
export default defineConfig({
	testDir: '.',
	testIgnore: /\/\.(site|guides)\//,  // other repos' copies
	timeout: 60000,
	workers: process.env.CI ? 3 : 2,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		viewport: { width: 1280, height: 900 },
		acceptDownloads: true,
		launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
	},
	// Each page is tested at its own address, by the file with its name. front is the list of them, and stratigraphy is its
	// list of places, with borders.spec.mjs for what's the same on both sides of a border
	projects: [
		at('front', '**/tests/front.spec.mjs', ''),
		...pagesIn('../docs').map(name => at(name, `**/tests/${name}.spec.mjs`, `${name}/`)),
		at('stratigraphy', ['**/stratigraphy/front.spec.mjs', '**/stratigraphy/borders.spec.mjs'], 'stratigraphy/'),
		...pagesIn('../docs/stratigraphy').map(name => at(name, `**/stratigraphy/${name}.spec.mjs`, `stratigraphy/${name}/`)),
	],
	webServer: [
		{ command: `node ${SITE}/tests/kit/serve.mjs`, url: ADDRESS, reuseExistingServer: !process.env.CI, env: { SITE: `${SITE}/docs`, TOOL: '../docs', SLUG, PORT: '8174', ALSO: 'guides=.guides/docs' } },
	],
});
