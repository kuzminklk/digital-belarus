import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import Reveal from '@/components/ui/Reveal';
import ArrowIcon from '@/components/ui/ArrowIcon';
import {CASE_IMAGES, caseRank, type CaseSlug} from '@/content/pages';
import styles from './Cases.module.css';

export type CaseItem = {
	slug: string;
	name: string;
	category: string;
	year: string;
	/** Every portfolio item is a demo until a paid case is published. */
	kind: 'demo';
	liveUrl: string;
	summary: string;
	challenge: string;
	solution: string;
	stack: string[];
	result: string;
	metric: string;
};

/** Portfolio gallery: honest demo labels, no filters or duplicated dialogs. */
export default async function Cases() {
	const t = await getTranslations('cases');
	const items = t.raw('items') as CaseItem[];
	const ordered = [...items].sort((a, b) => caseRank(a.slug) - caseRank(b.slug));

	return (
		<section
			id="cases"
			className={`section section--flush-top ${styles.cases}`}
			aria-label={t('label')}
		>
			<div className="container">
				<ul className={styles.grid}>
					{ordered.map((item, index) => (
						<li key={item.slug}>
							<Reveal delay={Math.min(index * 35, 210)}>
								<Link href={`/cases/${item.slug}`} className={styles.card}>
									<span className={styles.imageFrame}>
										<Image
											src={CASE_IMAGES[item.slug as CaseSlug]}
											alt=""
											fill
											unoptimized
											sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
											className={styles.image}
										/>
										<span className={`mono ${styles.kind}`}>{t('demo')}</span>
									</span>
									<span className={styles.caption}>
										<span className={styles.metaRow}>
											<span className={`mono ${styles.meta}`}>
												{item.category}
											</span>
											<span className={`mono ${styles.meta}`}>
												{item.year}
											</span>
										</span>
										<span className={styles.name}>{item.name}</span>
										<span className={styles.metricRow}>
											<span className={`mono ${styles.metric}`}>
												{item.metric}
											</span>
											<span className={`mono ${styles.view}`}>
												{t('viewCase')}
												<ArrowIcon size={12} />
											</span>
										</span>
									</span>
								</Link>
							</Reveal>
						</li>
					))}
				</ul>

				<Reveal>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
