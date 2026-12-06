import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowIcon from '@/components/ui/ArrowIcon';
import styles from './Mission.module.css';

type Pillar = {
	code: string;
	title: string;
	text: string;
};

type ProBono = {
	kicker: string;
	title: string;
	text: string;
	exampleCta: string;
	pitchCta: string;
};

export default async function Mission() {
	const t = await getTranslations('mission');
	const pillars = t.raw('pillars') as Pillar[];
	const disciplines = t.raw('disciplines') as string[];
	const proBono = t.raw('proBono') as ProBono;

	return (
		<section id="mission" className={`section ${styles.mission}`} aria-label={t('label')}>
			<div className="container">
				<SectionHeading
					index={t('index')}
					label={t('label')}
					title={t('title')}
					accent={t('titleAccent')}
					typeName="section.mission"
					intro={t('intro')}
				/>

				<div className={styles.pillars}>
					{pillars.map((pillar, index) => (
						<Reveal
							className={styles.pillarReveal}
							delay={index * 70}
							key={pillar.code}
						>
							<article className={styles.pillar}>
								<p className={`mono ${styles.pillarCode}`}>{pillar.code}</p>
								<h3 className={styles.pillarTitle}>{pillar.title}</h3>
								<p className={styles.pillarText}>{pillar.text}</p>
							</article>
						</Reveal>
					))}
				</div>

				<Reveal>
					<div className={styles.disciplines}>
						<p className={`mono ${styles.disciplinesLabel}`}>{t('disciplinesLabel')}</p>
						<ul className={styles.disciplineList}>
							{disciplines.map((item) => (
								<li className="tag" key={item}>
									{item}
								</li>
							))}
						</ul>
					</div>
				</Reveal>

				<Reveal>
					<aside className={`panel ${styles.proBono}`}>
						<div className={styles.proBonoCopy}>
							<p className={`mono ${styles.proBonoKicker}`}>{proBono.kicker}</p>
							<h3 className={styles.proBonoTitle}>{proBono.title}</h3>
							<p className={styles.proBonoText}>{proBono.text}</p>
						</div>
						<div className={styles.proBonoActions}>
							<Link href="/cases/tourist-volkovysk" className="btn btn--primary">
								{proBono.exampleCta}
								<ArrowIcon />
							</Link>
							<Link href="/contact" className="btn btn--ghost">
								{proBono.pitchCta}
								<ArrowIcon />
							</Link>
						</div>
					</aside>
				</Reveal>
			</div>
		</section>
	);
}
