import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import PriceList from './PriceList';
import type {ServiceItem} from './Services';
import styles from './HomePrices.module.css';

type PricingContext = {
	id: string;
	rate: string;
	title: string;
	description: string;
};

const KEY_SERVICES = ['websites', 'bots', 'ai', 'automation', 'commerce'];

export default async function HomePrices() {
	const t = await getTranslations('home.prices');
	const servicesT = await getTranslations('services');
	const pricingT = await getTranslations('pricing');
	const items = servicesT.raw('items') as ServiceItem[];
	const contexts = pricingT.raw('contexts') as PricingContext[];
	const keyItems = KEY_SERVICES.map((id) => items.find((item) => item.id === id)).filter(
		(item): item is ServiceItem => Boolean(item),
	);
	const regional = contexts.find((context) => context.id === 'regional');
	const social = contexts.find((context) => context.id === 'social');

	return (
		<section id="prices" className={`section ${styles.prices}`} aria-label={t('label')}>
			<div className="container">
				<SectionHeading
					index="02"
					label={t('label')}
					title={t('title')}
					accent={t('titleAccent')}
					typeName="home.prices"
					intro={t('intro')}
				/>

				<div className={styles.layout}>
					<PriceList items={keyItems} dense />

					<aside className={styles.aside}>
						{regional ? (
							<div className={`${styles.context} ${styles.featured}`}>
								<span className={`mono ${styles.rate}`}>{regional.rate}</span>
								<h3 className={styles.contextTitle}>{regional.title}</h3>
								<p className={styles.contextText}>{regional.description}</p>
							</div>
						) : null}
						{social ? (
							<div className={styles.context}>
								<span className={`mono ${styles.rate}`}>{social.rate}</span>
								<h3 className={styles.contextTitle}>{social.title}</h3>
								<p className={styles.contextText}>{social.description}</p>
							</div>
						) : null}

						<div className={styles.actions}>
							<Link href="/pricing" className="btn btn--primary btn--small">
								{t('all')}
								<ArrowIcon size={12} />
							</Link>
							<Link href="/calculator" className="btn btn--ghost btn--small">
								{t('calc')}
								<ArrowIcon size={12} />
							</Link>
						</div>

						<Reveal>
							<p className={styles.note}>{pricingT('note')}</p>
						</Reveal>
					</aside>
				</div>
			</div>
		</section>
	);
}
