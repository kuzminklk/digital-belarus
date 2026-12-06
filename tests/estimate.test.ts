import {describe, expect, it} from 'vitest';
import {
	calculateEstimate,
	formatInteger,
	scalePrice,
	type EstimateCatalog,
} from '../src/lib/estimate';

const catalog: EstimateCatalog = {
	scales: [
		{
			id: 'regional',
			label: 'Regions / small business',
			badge: '−25%',
			description: 'Regional rate',
			multiplier: 0.75,
		},
		{
			id: 'minsk',
			label: 'Minsk / standard',
			badge: '1.0×',
			description: 'Standard rate',
			multiplier: 1,
		},
		{
			id: 'growth',
			label: 'Complex / scale',
			badge: '1.3×',
			description: 'Complex systems',
			multiplier: 1.3,
		},
	],
	types: [
		{id: 'websites', label: 'Websites & landings', price: 1200, days: 10},
		{id: 'bots', label: 'Telegram bots', price: 1000, days: 8},
	],
	options: [
		{id: 'design', label: 'Custom graphics', price: 400, days: 4},
		{id: 'crm', label: 'CRM integration', price: 450, days: 3},
	],
	supportOptions: [
		{id: 'included', label: '30 days included', price: 0, days: 0},
		{id: 'care', label: 'Extended care (3m)', price: 450, days: 0},
	],
};

describe('scalePrice', () => {
	it('returns base price unrounded at 1x multiplier', () => {
		expect(scalePrice(1230, 1)).toBe(1230);
	});

	it('rounds scaled prices to nearest 50 BYN', () => {
		expect(scalePrice(1200, 0.75)).toBe(900);
		expect(scalePrice(450, 0.75)).toBe(350);
		expect(scalePrice(1200, 1.3)).toBe(1550);
	});
});

describe('calculateEstimate', () => {
	it('sums base service, scaled add-ons, and unscaled support', () => {
		const result = calculateEstimate(
			{scaleId: 'minsk', typeId: 'websites', optionIds: ['design', 'crm'], supportId: 'care'},
			catalog,
		);

		expect(result.scale.id).toBe('minsk');
		expect(result.price).toBe(1200 + 400 + 450 + 450);
		expect(result.days).toBe(10 + 4 + 3);
	});

	it('applies regional 0.75x multiplier to service and add-ons only', () => {
		const result = calculateEstimate(
			{scaleId: 'regional', typeId: 'websites', optionIds: ['design'], supportId: 'care'},
			catalog,
		);

		expect(result.scale.multiplier).toBe(0.75);
		expect(result.price).toBe(scalePrice(1200, 0.75) + scalePrice(400, 0.75) + 450);
		expect(result.days).toBe(14);
	});

	it('applies 1.3x multiplier for complex projects', () => {
		const result = calculateEstimate(
			{scaleId: 'growth', typeId: 'bots', optionIds: [], supportId: 'included'},
			catalog,
		);

		expect(result.price).toBe(scalePrice(1000, 1.3));
		expect(result.days).toBe(8);
	});

	it('throws on unknown scale, type, or option id', () => {
		expect(() =>
			calculateEstimate(
				{scaleId: 'enterprise', typeId: 'websites', optionIds: [], supportId: 'included'},
				catalog,
			),
		).toThrow('Unknown estimate scale');

		expect(() =>
			calculateEstimate(
				{scaleId: 'minsk', typeId: 'unknown', optionIds: [], supportId: 'included'},
				catalog,
			),
		).toThrow('Unknown estimate type');

		expect(() =>
			calculateEstimate(
				{scaleId: 'minsk', typeId: 'websites', optionIds: ['nope'], supportId: 'included'},
				catalog,
			),
		).toThrow('Unknown estimate option');
	});

	it('falls back to 1x default scale when catalog omits scales', () => {
		const minimalCatalog: EstimateCatalog = {
			types: catalog.types,
			options: catalog.options,
			supportOptions: catalog.supportOptions,
		};
		const result = calculateEstimate(
			{typeId: 'bots', optionIds: ['design'], supportId: 'included'},
			minimalCatalog,
		);

		expect(result.scale.multiplier).toBe(1);
		expect(result.price).toBe(1400);
	});
});

describe('formatInteger', () => {
	it('formats BYN integers according to locale rules', () => {
		expect(formatInteger(2400, 'en')).toBe('2,400');
		expect(formatInteger(2400, 'ru').replace(/\s/g, ' ')).toBe('2 400');
		expect(formatInteger(2400, 'be').replace(/\s/g, ' ')).toBe('2 400');
	});
});
