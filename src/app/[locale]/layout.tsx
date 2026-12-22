import type {Metadata, Viewport} from 'next';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Grain from '@/components/layout/Grain';
import '../globals.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: [
		{media: '(prefers-color-scheme: dark)', color: '#12100d'},
		{media: '(prefers-color-scheme: light)', color: '#f5efe2'},
	],
	colorScheme: 'dark light',
};

const THEME_INIT_SCRIPT = `(function(){try{var k='db-theme',s=localStorage.getItem(k),t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;}catch(e){}})();`;

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});

	return {
		metadataBase: new URL(site.url),
		title: {
			default: t('title'),
			template: `%s — ${t('siteName')}`,
		},
		description: t('description'),
		keywords: t('keywords'),
		applicationName: t('siteName'),
		authors: [{name: 'Daniel Kuzmin', url: site.personal}],
		creator: 'Digital Belarus',
		publisher: t('siteName'),
		formatDetection: {telephone: false, address: false, email: false},
		icons: {
			icon: [
				{url: '/favicon.svg', type: 'image/svg+xml'},
				{url: '/icon.png', sizes: '512x512', type: 'image/png'},
			],
			apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const t = await getTranslations('a11y');
	const meta = await getTranslations('meta');
	const studio = await getTranslations('studio');
	const locality = locale === 'en' ? 'Minsk' : 'Минск';
	const country = locale === 'en' ? 'Belarus' : 'Беларусь';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		'@id': `${site.url}/${locale}#studio`,
		name: meta('siteName'),
		alternateName: 'Digital Belarus',
		url: `${site.url}/${locale}`,
		image: `${site.url}/og/${locale}.png`,
		logo: `${site.url}/icon.png`,
		description: meta('description'),
		email: site.email,
		telephone: site.phone,
		founder: {
			'@type': 'Person',
			name: studio('founderName'),
			url: site.personal,
			sameAs: [site.github],
		},
		address: {
			'@type': 'PostalAddress',
			addressLocality: locality,
			addressCountry: 'BY',
		},
		areaServed: {
			'@type': 'Country',
			name: country,
		},
		availableLanguage: ['Russian', 'Belarusian', 'English'],
		contactPoint: {
			'@type': 'ContactPoint',
			telephone: site.phone,
			email: site.email,
			contactType: 'customer service',
			availableLanguage: ['Russian', 'Belarusian', 'English'],
		},
		sameAs: [site.telegram, site.github],
	};

	return (
		<html lang={locale} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{__html: THEME_INIT_SCRIPT}} />
				<link
					rel="preload"
					href="/fonts/handjet-normal-cyrillic-100-900.woff2"
					as="font"
					type="font/woff2"
					crossOrigin="anonymous"
				/>
				<link
					rel="preload"
					href="/fonts/handjet-normal-latin-100-900.woff2"
					as="font"
					type="font/woff2"
					crossOrigin="anonymous"
				/>
			</head>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
					}}
				/>
				<NextIntlClientProvider>
					<span id="top" className="anchor-top" aria-hidden="true" />
					<Grain />
					<a className="skip-link" href="#main">
						{t('skipToContent')}
					</a>
					<Header />
					<main id="main">{children}</main>
					<Footer />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
