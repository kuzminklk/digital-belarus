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
	it('exposes 13 unique demo case slugs with existing pixel covers', () => {
		expect(CASE_SLUGS).toHaveLength(13);
		expect(new Set(CASE_SLUGS).size).toBe(13);

		for (const slug of CASE_SLUGS) {
			expect(isCaseSlug(slug)).toBe(true);
			const imagePath = CASE_IMAGES[slug];
			expect(imagePath).toBe(`/pixel/case-${slug}.png`);
			expect(existsSync(join(process.cwd(), 'public', imagePath))).toBe(true);
		}

		expect(isCaseSlug('rubens')).toBe(true);
		expect(isCaseSlug('tavkor-plus')).toBe(true);
		expect(isCaseSlug('mell')).toBe(true);
		expect(isCaseSlug('brows')).toBe(true);
		expect(isCaseSlug('accounting-volkovysk')).toBe(true);
		expect(isCaseSlug('unknown-project')).toBe(false);
		expect(isServiceSlug('websites')).toBe(true);
		expect(isServiceSlug('web-apps')).toBe(true);
		expect(isServiceSlug('redesign')).toBe(true);
		expect(isServiceSlug('local-seo')).toBe(true);
		expect(isServiceSlug('design')).toBe(true);
		expect(isServiceSlug('unknown-service')).toBe(false);
		expect(SERVICE_SLUGS).toHaveLength(10);
	});

	it('keeps services and cases.items aligned across all locale catalogs', () => {
		for (const locale of locales) {
			const catalog = JSON.parse(
				readFileSync(join(process.cwd(), 'messages', `${locale}.json`), 'utf8'),
			) as {
				services: {
					items: Array<{id: string}>;
				};
				servicePages: Record<string, {intro: string; includes: string[]}>;
				pricing: {
					contexts: Array<{id: string}>;
					calculator: {
						scales: Array<{id: string; multiplier: number}>;
						types: Array<{id: string; price: number; days: number}>;
					};
				};
				cases: {
					items: Array<{slug: string; kind: string; liveUrl: string}>;
				};
			};

			expect(catalog.services.items.map((item) => item.id)).toEqual([...SERVICE_SLUGS]);
			for (const slug of SERVICE_SLUGS) {
				expect(catalog.servicePages[slug]?.intro).toBeTruthy();
				expect(catalog.servicePages[slug]?.includes.length).toBeGreaterThanOrEqual(4);
			}

			expect(catalog.pricing.contexts.map((item) => item.id)).toEqual([
				'regional',
				'minsk',
				'social',
			]);
			expect(catalog.pricing.calculator.scales.map((item) => item.id)).toEqual([
				'regional',
				'minsk',
				'growth',
			]);
			expect(catalog.pricing.calculator.types.map((item) => item.id)).toEqual([
				...SERVICE_SLUGS,
			]);

			expect(catalog.cases.items).toHaveLength(CASE_SLUGS.length);
			expect(new Set(catalog.cases.items.map((item) => item.slug))).toEqual(
				new Set(CASE_SLUGS),
			);

			for (const item of catalog.cases.items) {
				expect(item.kind).toBe('demo');
				if (item.slug === 'spadchyna' || item.slug === 'prabot') {
					expect(item.liveUrl).toBe('');
				} else {
					expect(item.liveUrl).toMatch(/^https:\/\//);
				}
			}
		}
	});
});
