import {getTranslations} from 'next-intl/server';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CalculatorSheet from './CalculatorSheet';
import styles from './Pricing.module.css';

type PricingContext = {
	id: string;
	code: string;
	rate: string;
	title: string;
	description: string;
	points: string[];
};

type PricingProps = {
	showHeading?: boolean;
};

/** Unified pricing section: regional/scale rates + live service calculator. */
export default async function Pricing({showHeading = true}: PricingProps) {
	const t = await getTranslations('pricing');
	const contexts = t.raw('contexts') as PricingContext[];
	const calcTitle = t('calculator.title');
	const calcTitleAccent = t('calculator.titleAccent');

	return (
		<section
			id="pricing"
			className={`section on-paper ${styles.pricing}`}
			aria-label={t('label')}
		>
			<div className="container">
				{showHeading ? (
					<SectionHeading
						index={t('index')}
						label={t('label')}
						title={t('title')}
						accent={t('titleAccent')}
						typeName="section.pricing"
						intro={t('intro')}
					/>
				) : null}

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
								<h3 className={styles.title}>{context.title}</h3>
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

				<div id="calculator" className={styles.calcBlock}>
					<div className={styles.calcHeader}>
						<p className={`mono ${styles.calcKicker}`}>
							{t('calculator.index')} — {t('calculator.label')}
						</p>
						<h3 className={styles.calcHeading}>
							{calcTitle} <span className={styles.calcAccent}>{calcTitleAccent}</span>
						</h3>
						<p className={styles.calcIntro}>{t('calculator.intro')}</p>
					</div>

					<CalculatorSheet />
				</div>

				<Reveal>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
