import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './HomeFounder.module.css';

type Fact = {label: string; value: string};

export default async function HomeFounder() {
	const t = await getTranslations('home.founder');
	const studio = await getTranslations('studio');
	const facts = studio.raw('facts') as Fact[];

	return (
		<section
			id="studio"
			className={`section on-paper ${styles.founder}`}
			aria-label={t('label')}
		>
			<div className="container">
				<SectionHeading
					index="03"
					label={t('label')}
					title={t('title')}
					accent={t('titleAccent')}
					typeName="home.founder"
					intro={t('intro')}
				/>

				<div className={styles.layout}>
					<Reveal className={styles.portraitReveal}>
						<figure className={styles.portrait}>
							<div className={styles.portraitFrame}>
								<Image
									src="/pixel/portrait.png"
									alt={studio('portraitAlt')}
									width={900}
									height={900}
									unoptimized
									sizes="(max-width: 900px) 100vw, 38vw"
									className={styles.portraitImage}
								/>
							</div>
							<figcaption className={styles.caption}>
								<span className={styles.name}>{studio('founderName')}</span>
								<span className={`mono ${styles.role}`}>
									{studio('founderRole')}
								</span>
							</figcaption>
						</figure>
					</Reveal>

					<Reveal className={styles.copyReveal} delay={90}>
						<div className={styles.copy}>
							<div className={styles.statement}>
								<p className={`mono ${styles.statementLabel}`}>
									{t('missionLabel')}
								</p>
								<p className={styles.statementText}>{t('mission')}</p>
							</div>
							<div className={styles.statement}>
								<p className={`mono ${styles.statementLabel}`}>
									{t('visionLabel')}
								</p>
								<p className={styles.statementText}>{t('vision')}</p>
							</div>

							<p className={styles.bio}>{studio('founderBio')}</p>

							<dl className={styles.facts}>
								{facts.map((fact) => (
									<div key={fact.label}>
										<dt className={`mono ${styles.factLabel}`}>{fact.label}</dt>
										<dd className={styles.factValue}>{fact.value}</dd>
									</div>
								))}
							</dl>

							<Link href="/about" className="link-underline">
								{t('cta')}
								<ArrowIcon size={12} />
							</Link>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
