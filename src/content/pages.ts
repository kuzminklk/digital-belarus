/** Route-level content shared across locales (slugs, images, path lists). */

export const SERVICE_SLUGS = [
	'websites',
	'commerce',
	'bots',
	'ai',
	'automation',
	'web-apps',
	'redesign',
	'local-seo',
	'design',
	'analytics',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

/**
 * Curated portfolio order. Every item in `cases.items` carries a `slug`; the
 * catalog order is no longer assumed to be the display order.
 */
export const CASE_SLUGS = [
	'tavkor-plus',
	'rubens',
	'mell',
	'brows',
	'reforma',
	'day-night',
	'accounting-volkovysk',
	'central-park',
	'happy-people',
	'tourist-volkovysk',
	'yasna',
	'spadchyna',
	'prabot',
] as const;

export type CaseSlug = (typeof CASE_SLUGS)[number];

/** Four strongest projects shown on the home page. */
export const FEATURED_CASE_SLUGS: readonly CaseSlug[] = ['tavkor-plus', 'rubens', 'mell', 'brows'];

/** Case cover art follows the same 16-colour pixel-art pipeline for every slug. */
export const CASE_IMAGES: Record<CaseSlug, string> = {
	'tavkor-plus': '/pixel/case-tavkor-plus.png',
	rubens: '/pixel/case-rubens.png',
	mell: '/pixel/case-mell.png',
	brows: '/pixel/case-brows.png',
	reforma: '/pixel/case-reforma.png',
	'day-night': '/pixel/case-day-night.png',
	'accounting-volkovysk': '/pixel/case-accounting-volkovysk.png',
	'central-park': '/pixel/case-central-park.png',
	'happy-people': '/pixel/case-happy-people.png',
	'tourist-volkovysk': '/pixel/case-tourist-volkovysk.png',
	yasna: '/pixel/case-yasna.png',
	spadchyna: '/pixel/case-spadchyna.png',
	prabot: '/pixel/case-prabot.png',
};

export const HUB_PATHS = [
	'/services',
	'/cases',
	'/pricing',
	'/calculator',
	'/about',
	'/faq',
	'/contact',
] as const;

export function isServiceSlug(value: string): value is ServiceSlug {
	return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function isCaseSlug(value: string): value is CaseSlug {
	return (CASE_SLUGS as readonly string[]).includes(value);
}

export function caseRank(slug: string): number {
	const index = (CASE_SLUGS as readonly string[]).indexOf(slug);
	return index === -1 ? CASE_SLUGS.length : index;
}
