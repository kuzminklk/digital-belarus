import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {CASE_SLUGS} from '../src/content/pages';
import {
	PROJECT_MATERIAL_CREDITS,
	PUBLIC_DOMAIN_CREDITS,
	SHARE_ALIKE_CREDITS,
	STUDIO_CREDITS,
	TYPEFACES,
} from '../src/content/credits';
import {site} from '../src/lib/site';

describe('public contact details', () => {
	it('publishes the founder phone and email as clickable constants', () => {
		expect(site.email).toBe('kuzminkdk@gmail.com');
		expect(site.phone).toBe('+375298507980');
		expect(site.phoneDisplay).toBe('+375 29 850-79-80');
	});
});

describe('image credits', () => {
	const all = [
		...SHARE_ALIKE_CREDITS,
		...PUBLIC_DOMAIN_CREDITS,
		...PROJECT_MATERIAL_CREDITS,
		...STUDIO_CREDITS,
	];

	it('covers every case slug exactly once', () => {
		const caseCreditSlugs = all
			.map((item) => item.slug)
			.filter((slug): slug is string => Boolean(slug));
		expect(new Set(caseCreditSlugs)).toEqual(new Set(CASE_SLUGS));
		expect(caseCreditSlugs).toHaveLength(CASE_SLUGS.length);
	});

	it('keeps full CC BY-SA attribution and licence links', () => {
		expect(SHARE_ALIKE_CREDITS.map((item) => item.slug)).toEqual([
			'spadchyna',
			'tourist-volkovysk',
		]);
		for (const item of SHARE_ALIKE_CREDITS) {
			expect(item.author).toBeTruthy();
			expect(item.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
			expect(item.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\/licenses\/by-sa\//);
			expect(item.changes).toBe('pixel-art');
		}
	});

	it('keeps typeface and repository links and a non-empty licence record', () => {
		expect(TYPEFACES.map((typeface) => typeface.name)).toEqual([
			'Cormorant Garamond',
			'Handjet',
		]);
		for (const typeface of TYPEFACES) {
			expect(typeface.licenseUrl).toMatch(/^https:\/\//);
			expect(typeface.sourceUrl).toMatch(/^https:\/\//);
		}
		for (const item of all) {
			expect(item.author).toBeTruthy();
			if (
				item.license === 'cc-by-sa-4.0' ||
				item.license === 'cc-by-sa-3.0' ||
				item.license === 'cc0'
			) {
				expect(item.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//);
			}
		}
	});

	it('ships a generated page.credits display mask for every locale', () => {
		const manifest = JSON.parse(
			readFileSync(join(process.cwd(), 'src/content/pixel-type.json'), 'utf8'),
		) as Record<string, Record<string, {src: string; mobile?: {src: string}}>>;
		for (const locale of ['ru', 'be', 'en']) {
			expect(manifest[locale]?.['page.credits']?.src).toBe(
				`/type/${locale}/page-credits.png`,
			);
			expect(manifest[locale]?.['page.credits']?.mobile?.src).toBe(
				`/type/${locale}/page-credits-mobile.png`,
			);
		}
	});
});
