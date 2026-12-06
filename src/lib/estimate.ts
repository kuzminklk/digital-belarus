/** Pure pricing-calculator logic. Labels live in the message catalogs. */

export type EstimateScale = {
	id: string;
	label: string;
	badge: string;
	description: string;
	multiplier: number;
};

export type EstimateLine = {
	id: string;
	label: string;
	price: number;
	days: number;
};

export type EstimateCatalog = {
	scales?: EstimateScale[];
	types: EstimateLine[];
	options: EstimateLine[];
	supportOptions: EstimateLine[];
};

export type EstimateSelection = {
	scaleId?: string;
	typeId: string;
	optionIds: string[];
	supportId: string;
};

export type EstimateResult = {
	scale: EstimateScale;
	type: EstimateLine;
	options: EstimateLine[];
	support: EstimateLine;
	price: number;
	days: number;
};

const DEFAULT_SCALE: EstimateScale = {
	id: 'default',
	label: 'Standard',
	badge: '1×',
	description: '',
	multiplier: 1,
};

/**
 * Scales a standard Minsk BYN figure by the selected city/business-scale
 * multiplier, rounding to the nearest 50 BYN for clean indicative figures.
 */
export function scalePrice(basePrice: number, multiplier: number): number {
	if (multiplier === 1) return basePrice;
	return Math.round((basePrice * multiplier) / 50) * 50;
}

/**
 * Calculates a transparent ballpark estimate: (base type + selected add-ons)
 * scaled by city/business-size multiplier, plus optional post-launch care.
 * Throws when ids are unknown so translation mistakes fail loudly.
 */
export function calculateEstimate(
	selection: EstimateSelection,
	catalog: EstimateCatalog,
): EstimateResult {
	let scale: EstimateScale = DEFAULT_SCALE;
	if (catalog.scales && catalog.scales.length > 0) {
		const requested = selection.scaleId ?? catalog.scales[0]?.id;
		const matched = catalog.scales.find((item) => item.id === requested);
		if (!matched) {
			throw new Error(`Unknown estimate scale: ${selection.scaleId}`);
		}
		scale = matched;
	}

	const type = catalog.types.find((item) => item.id === selection.typeId);
	if (!type) {
		throw new Error(`Unknown estimate type: ${selection.typeId}`);
	}

	const options = selection.optionIds.map((id) => {
		const option = catalog.options.find((item) => item.id === id);
		if (!option) throw new Error(`Unknown estimate option: ${id}`);
		return option;
	});

	const support =
		catalog.supportOptions.find((item) => item.id === selection.supportId) ??
		catalog.supportOptions[0];

	if (!support) {
		throw new Error('Estimate catalog has no support options');
	}

	const scopedPrice =
		scalePrice(type.price, scale.multiplier) +
		options.reduce((total, option) => total + scalePrice(option.price, scale.multiplier), 0);
	const price = scopedPrice + support.price;
	const days = type.days + options.reduce((total, option) => total + option.days, 0);

	return {scale, type, options, support, price, days};
}

/**
 * Deterministic integer grouping: a non-breaking space for Cyrillic locales and
 * a comma for English. We deliberately do not use Intl here because Node and
 * Chrome ship different Belarusian locale data, which caused hydration
 * mismatches for prices.
 */
export function formatInteger(value: number, locale: string): string {
	const digits = Math.round(value).toString();
	const separator = locale === 'en' ? ',' : '\u00A0';
	return digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}
