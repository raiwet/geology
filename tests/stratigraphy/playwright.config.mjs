// The tests: npx playwright test, in this folder (the README says how to set them up)
import fs from 'node:fs';
import { defineConfig } from '@playwright/test';

const SLUG = 'stratigraphy', ADDRESS = `http://localhost:8174/${SLUG}/`;
const PLACES = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/manifest.webmanifest`));  // every folder that's a place
const SITE = '.site';  // a copy of raiwet.github.io: the shared files and the test kit
export default defineConfig({
	testDir: '.',
	testIgnore: /\/\.(site|guides)\//,  // other repos' copies
	timeout: 60000,
	workers: 1,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		viewport: { width: 1280, height: 900 },
		acceptDownloads: true,
		launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
	},
	// Each place is tested at its own address, by the file with its name. front.spec.mjs is the list of them,
	// and borders.spec.mjs is what's the same on both sides of a border
	projects: [{ name: 'front', testMatch: ['front.spec.mjs', 'borders.spec.mjs'], use: { baseURL: ADDRESS } }, ...PLACES.map(name => ({ name, testMatch: `${name}.spec.mjs`, use: { baseURL: `${ADDRESS}${name}/` } }))],
	webServer: [
		{ command: `node ${SITE}/tests/kit/serve.mjs`, url: ADDRESS, reuseExistingServer: !process.env.CI, env: { SITE: `${SITE}/docs`, TOOL: '../docs', SLUG, PORT: '8174', ALSO: 'guides=.guides/docs' } },
	],
});
