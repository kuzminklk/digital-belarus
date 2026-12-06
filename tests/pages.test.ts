import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {
	CASE_IMAGES,
	CASE_SLUGS,
	SERVICE_SLUGS,
	isCaseSlug,
	isServiceSlug,
} from '../src/content/pages';

const locales = ['ru', 'be', 'en'] as const;

describe('pages route contracts', () => {
	it('exposes 8 unique case slugs with existing pixel covers', () => {
		expect(CASE_SLUGS).toHaveLength(8);
		expect(new Set(CASE_SLUGS).size).toBe(8);

		for (const slug of CASE_SLUGS) {
			expect(isCaseSlug(slug)).toBe(true);
			const imagePath = CASE_IMAGES[slug];
			expect(imagePath).toBe(`/pixel/case-${slug}.png`);
			expect(existsSync(join(process.cwd(), 'public', imagePath))).toBe(true);
		}

		expect(isCaseSlug('unknown-project')).toBe(false);
		expect(isServiceSlug('websites')).toBe(true);
		expect(isServiceSlug('unknown-service')).toBe(false);
		expect(SERVICE_SLUGS).toHaveLength(6);
	});

	it('keeps cases.items aligned across all locale catalogs', () => {
		for (const locale of locales) {
			const catalog = JSON.parse(
				readFileSync(join(process.cwd(), 'messages', `${locale}.json`), 'utf8'),
			) as {
				cases: {
					items: Array<{kind: string; liveUrl: string}>;
				};
			};

			expect(catalog.cases.items).toHaveLength(CASE_SLUGS.length);

			for (const item of catalog.cases.items) {
				if (item.kind === 'live' || item.kind === 'social') {
					expect(item.liveUrl).toMatch(/^https:\/\//);
				} else {
					expect(item.liveUrl).toBe('');
				}
			}
		}
	});
});
