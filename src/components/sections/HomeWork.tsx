import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import {CASE_IMAGES, FEATURED_CASE_SLUGS, type CaseSlug} from '@/content/pages';
import type {CaseItem} from './Cases';
import styles from './HomeWork.module.css';

export default async function HomeWork() {
	const t = await getTranslations('home.work');
	const casesT = await getTranslations('cases');
	const items = casesT.raw('items') as CaseItem[];
	const bySlug = new Map(items.map((item) => [item.slug, item]));
	const featured = FEATURED_CASE_SLUGS.map((slug) => bySlug.get(slug)).filter(
		(item): item is CaseItem => Boolean(item),
	);

	return (
		<section id="work" className={`section on-paper ${styles.work}`} aria-label={t('label')}>
			<div className="container">
				<SectionHeading
					index="01"
					label={t('label')}
					title={t('title')}
					accent={t('titleAccent')}
					typeName="home.work"
					intro={t('intro')}
				/>

				<ul className={styles.grid}>
					{featured.map((item, index) => (
						<li key={item.slug}>
							<Reveal delay={Math.min(index * 70, 210)}>
								<Link href={`/cases/${item.slug}`} className={styles.card}>
									<span className={styles.imageFrame}>
										<Image
											src={CASE_IMAGES[item.slug as CaseSlug]}
											alt=""
											fill
											unoptimized
											sizes="(max-width: 900px) 100vw, 50vw"
											className={styles.image}
										/>
										<span className={`mono ${styles.kind}`}>
											{casesT('demo')}
										</span>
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
										<span className={styles.summary}>{item.summary}</span>
										<span className={styles.metricRow}>
											<span className={`mono ${styles.metric}`}>
												{item.metric}
											</span>
											<span className={`mono ${styles.view}`}>
												{casesT('viewCase')}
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
					<div className={styles.footer}>
						<p className={styles.note}>{t('note')}</p>
						<Link href="/cases" className="link-underline">
							{t('all')}
							<ArrowIcon size={12} />
						</Link>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
