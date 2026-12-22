/** Site-wide constants that are language-independent. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
	name: 'Digital Belarus',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : 'https://digital-belarus.vercel.app'),
	telegram: 'https://t.me/kuzminklk',
	telegramHandle: '@kuzminklk',
	email: 'kuzminkdk@gmail.com',
	phone: '+375298507980',
	phoneDisplay: '+375 29 850-79-80',
	github: 'https://github.com/kuzminklk',
	personal: 'https://kuzminklk.vercel.app/about',
	founderGithub: 'https://github.com/kuzminklk',
	coordinates: {lat: 53.9006, lon: 27.559, label: 'Minsk'},
	foundingYear: 2024,
} as const;

/** Main navigation: the five primary page routes. */
export const mainNav = [
	{key: 'services', href: '/services'},
	{key: 'cases', href: '/cases'},
	{key: 'pricing', href: '/pricing'},
	{key: 'studio', href: '/about'},
	{key: 'faq', href: '/faq'},
] as const;
