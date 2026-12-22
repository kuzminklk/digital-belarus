import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import Reveal from '@/components/ui/Reveal';
import ArrowIcon from '@/components/ui/ArrowIcon';
import PriceList from './PriceList';
import type {ServiceItem} from './Services';
import styles from './Pricing.module.css';

type PricingContext = {
	id: string;
	code: string;
	rate: string;
	title: string;
	description: string;
	points: string[];
};

/** Pricing page: regional/scale/pro-bono logic, base Minsk price list and a calculator link. */
export default async function Pricing() {
	const t = await getTranslations('pricing');
	const services = await getTranslations('services');
	const pages = await getTranslations('pages');
	const common = await getTranslations('common');
	const contexts = t.raw('contexts') as PricingContext[];
	const items = services.raw('items') as ServiceItem[];

	return (
		<section
			id="pricing"
			className={`section section--flush-top on-paper ${styles.pricing}`}
			aria-label={t('label')}
		>
			<div className="container">
				<div className={styles.contexts}>
					{contexts.map((context, index) => (
						<Reveal
							className={styles.contextReveal}
							delay={index * 70}
							key={context.id}
						>
							<article
								className={`panel ${styles.context} ${
									context.id === 'regional' ? styles.featured : ''
								}`}
							>
								<header className={styles.head}>
									<span className={`mono ${styles.code}`}>{context.code}</span>
									<span className={`mono ${styles.rate}`}>{context.rate}</span>
								</header>
								<h2 className={styles.title}>{context.title}</h2>
								<p className={styles.description}>{context.description}</p>
								<ul className={styles.points}>
									{context.points.map((point) => (
										<li key={point}>{point}</li>
									))}
								</ul>
							</article>
						</Reveal>
					))}
				</div>

				<div className={styles.baseBlock}>
					<div className={styles.baseHead}>
						<p className={`mono ${styles.baseLabel}`}>{t('baseLabel')}</p>
						<h2 className={styles.baseTitle}>{t('baseTitle')}</h2>
						<p className={styles.baseIntro}>{t('baseIntro')}</p>
					</div>
					<PriceList items={items} />
				</div>

				<div className={styles.actions}>
					<Link href="/calculator" className="btn btn--primary">
						{common('ctaEstimate')}
						<ArrowIcon />
					</Link>
					<Link href="/services" className="link-underline">
						{pages('allServices')}
						<ArrowIcon size={12} />
					</Link>
				</div>

				<Reveal>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
