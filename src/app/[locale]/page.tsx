import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import Hero from '@/components/sections/Hero';
import HomeWork from '@/components/sections/HomeWork';
import HomePrices from '@/components/sections/HomePrices';
import HomeFounder from '@/components/sections/HomeFounder';
import CtaBand from '@/components/layout/CtaBand';

type HomePageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: HomePageProps): Promise<Metadata> {
	const {locale} = await params;
	const t = await getTranslations({locale, namespace: 'meta'});
	return pageMetadata({
		locale: locale as Locale,
		title: t('title'),
		description: t('description'),
		imageAlt: t('ogAlt'),
	});
}

export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<HomeWork />
			<HomePrices />
			<HomeFounder />
			<CtaBand tone="primary" />
		</>
	);
}
