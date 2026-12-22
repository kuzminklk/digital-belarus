import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PixelType from '@/components/brand/PixelType';
import ArrowIcon from '@/components/ui/ArrowIcon';
import type {CaseItem} from '@/components/sections/Cases';
import {
	CODE_REPOSITORY_URL,
	PROJECT_MATERIAL_CREDITS,
	PUBLIC_DOMAIN_CREDITS,
	SHARE_ALIKE_CREDITS,
	STUDIO_CREDITS,
	TYPEFACES,
	type CreditItem,
	type CreditLicense,
} from '@/content/credits';
import legal from '../privacy/privacy.module.css';
import styles from './credits.module.css';

type CreditsPageProps = {
	params: Promise<{locale: string}>;
};

type Labels = {
	work: string;
	author: string;
	source: string;
	license: string;
	changes: string;
	adaptation: string;
	sourceLink: string;
	licenseLink: string;
	projectLink: string;
	changesByKey: Record<string, string>;
	licenseByKey: Record<CreditLicense, string>;
	adaptationTemplate: (license: string) => string;
};

type PreparedCredit = {
	item: CreditItem;
	project?: string;
	title: string;
	changes: string;
	licenseLabel: string;
};

export async function generateMetadata({params}: CreditsPageProps): Promise<Metadata> {
	const {locale} = await params;
	const t = await getTranslations({locale, namespace: 'pages.credits'});
	return pageMetadata({
		locale: locale as Locale,
		path: '/credits',
		title: t('title'),
		description: t('intro'),
		imageAlt: t('title'),
	});
}

export default async function CreditsPage({params}: CreditsPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);
	const t = await getTranslations('credits');
	const pages = await getTranslations('pages');
	const common = await getTranslations('common');
	const casesT = await getTranslations('cases');
	const cases = casesT.raw('items') as CaseItem[];
	const caseNames = new Map(cases.map((item) => [item.slug, item.name]));

	const labels: Labels = {
		work: t('fields.work'),
		author: t('fields.author'),
		source: t('fields.source'),
		license: t('fields.license'),
		changes: t('fields.changes'),
		adaptation: t('fields.adaptation'),
		sourceLink: t('sourceLink'),
		licenseLink: t('licenseLink'),
		projectLink: t('projectLink'),
		changesByKey: {
			'pixel-art': t('changes.pixelArt'),
			dither: t('changes.dither'),
			spiced: t('changes.spiced'),
		},
		licenseByKey: {
			'public-domain': t('licenses.publicDomain'),
			cc0: t('licenses.cc0'),
			'cc-by-sa-4.0': t('licenses.ccBySa4'),
			'cc-by-sa-3.0': t('licenses.ccBySa3'),
			project: t('licenses.project'),
			own: t('licenses.own'),
		},
		adaptationTemplate: (license) => t('adaptationLicense', {license}),
	};

	const prepare = (items: CreditItem[]): PreparedCredit[] =>
		items.map((item) => ({
			item,
			project: item.slug ? caseNames.get(item.slug) : undefined,
			title: item.titleKey ? t(item.titleKey) : (item.title ?? item.id),
			changes: labels.changesByKey[item.changes] ?? item.changes,
			licenseLabel: labels.licenseByKey[item.license],
		}));

	const shareAlike = prepare(SHARE_ALIKE_CREDITS);
	const publicDomain = prepare(PUBLIC_DOMAIN_CREDITS);
	const projectMaterials = prepare(PROJECT_MATERIAL_CREDITS);
	const studioMaterials = prepare(STUDIO_CREDITS);

	return (
		<article className={`on-paper ${legal.page}`}>
			<div className={`container ${legal.inner}`}>
				<Link href="/" className={legal.back}>
					<ArrowIcon size={12} className={legal.backIcon} />
					{t('back')}
				</Link>

				<header className={legal.header}>
					<p className="mono">{common('brandLatin')} / CREDITS</p>
					<h1 className={legal.title}>
						<PixelType
							locale={locale}
							name="page.credits"
							text={pages('credits.title')}
							maxWidth={900}
						/>
					</h1>
					<p className={legal.updated}>{t('updated')}</p>
					<p className={legal.intro}>{t('intro')}</p>
				</header>

				<p className={styles.policy}>{t('policy')}</p>

				<div className={styles.groups}>
					<section className={styles.group} aria-labelledby="credits-share-alike">
						<header className={styles.groupHead}>
							<span className={styles.groupNum} aria-hidden="true">
								01
							</span>
							<div>
								<h2 id="credits-share-alike" className={styles.groupTitle}>
									{t('sections.shareAlike')}
								</h2>
								<p className={styles.groupNote}>{t('notes.shareAlike')}</p>
							</div>
						</header>

						<div className={styles.cards}>
							{shareAlike.map(({item, project, title, changes, licenseLabel}) => (
								<article className={styles.card} key={item.id}>
									<header className={styles.cardHead}>
										<div>
											{project ? (
												<Link
													href={`/cases/${item.slug}`}
													className={`mono ${styles.project}`}
												>
													{project}
												</Link>
											) : null}
											<p className={`mono ${styles.workLabel}`}>
												{labels.work}
											</p>
											<h3 className={styles.cardTitle}>{title}</h3>
										</div>
										<span className="tag">{licenseLabel}</span>
									</header>

									<dl className={styles.fields}>
										<div>
											<dt>{labels.author}</dt>
											<dd>{item.author}</dd>
										</div>
										<div>
											<dt>{labels.source}</dt>
											<dd>
												{item.sourceUrl ? (
													<a
														href={item.sourceUrl}
														target="_blank"
														rel="noreferrer"
													>
														{labels.sourceLink}
														<ArrowIcon size={11} />
													</a>
												) : (
													'—'
												)}
											</dd>
										</div>
										<div>
											<dt>{labels.license}</dt>
											<dd>
												{item.licenseUrl ? (
													<a
														href={item.licenseUrl}
														target="_blank"
														rel="noreferrer"
													>
														{licenseLabel}
														<ArrowIcon size={11} />
													</a>
												) : (
													licenseLabel
												)}
											</dd>
										</div>
										<div>
											<dt>{labels.changes}</dt>
											<dd>{changes}</dd>
										</div>
										<div>
											<dt>{labels.adaptation}</dt>
											<dd>{labels.adaptationTemplate(licenseLabel)}</dd>
										</div>
									</dl>

									{item.slug ? (
										<Link
											href={`/cases/${item.slug}`}
											className="link-underline"
										>
											{labels.projectLink}
											<ArrowIcon size={11} />
										</Link>
									) : null}
								</article>
							))}
						</div>
					</section>

					<CreditGroup
						id="credits-public-domain"
						number="02"
						title={t('sections.publicDomain')}
						note={t('notes.publicDomain')}
						items={publicDomain}
						labels={labels}
					/>

					<CreditGroup
						id="credits-project-materials"
						number="03"
						title={t('sections.projectMaterials')}
						note={t('notes.projectMaterials')}
						items={projectMaterials}
						labels={labels}
					/>

					<CreditGroup
						id="credits-studio-materials"
						number="04"
						title={t('sections.studioMaterials')}
						note={t('notes.studioMaterials')}
						items={studioMaterials}
						labels={labels}
					/>

					<section className={styles.group} aria-labelledby="credits-typefaces">
						<header className={styles.groupHead}>
							<span className={styles.groupNum} aria-hidden="true">
								05
							</span>
							<div>
								<h2 id="credits-typefaces" className={styles.groupTitle}>
									{t('sections.typefaces')}
								</h2>
							</div>
						</header>

						<ul className={styles.rows}>
							{TYPEFACES.map((typeface) => (
								<li className={styles.row} key={typeface.name}>
									<div className={styles.rowMain}>
										<span className={styles.project}>{typeface.name}</span>
										<span className={styles.work}>{t(typeface.roleKey)}</span>
									</div>
									<div className={styles.rowMeta}>
										<span className="tag">{t('licenses.ofl')}</span>
										<span className={styles.rowLinks}>
											<a
												href={typeface.licenseUrl}
												target="_blank"
												rel="noreferrer"
											>
												{labels.licenseLink}
												<ArrowIcon size={11} />
											</a>
											<a
												href={typeface.sourceUrl}
												target="_blank"
												rel="noreferrer"
											>
												{labels.sourceLink}
												<ArrowIcon size={11} />
											</a>
										</span>
									</div>
								</li>
							))}
						</ul>

						<p className={styles.codeNote}>
							{t('code')}{' '}
							<a
								href={CODE_REPOSITORY_URL}
								target="_blank"
								rel="noreferrer"
								className="link-underline"
							>
								{t('repository')}
								<ArrowIcon size={11} />
							</a>
						</p>
					</section>
				</div>

				<footer className={legal.footer}>
					<p className="mono">
						{common('brand')} · {common('minsk')}
					</p>
					<Link href="/" className="link-underline">
						{t('back')}
						<ArrowIcon size={12} />
					</Link>
				</footer>
			</div>
		</article>
	);
}

function CreditGroup({
	id,
	number,
	title,
	note,
	items,
	labels,
}: {
	id: string;
	number: string;
	title: string;
	note: string;
	items: PreparedCredit[];
	labels: Labels;
}) {
	return (
		<section className={styles.group} aria-labelledby={id}>
			<header className={styles.groupHead}>
				<span className={styles.groupNum} aria-hidden="true">
					{number}
				</span>
				<div>
					<h2 id={id} className={styles.groupTitle}>
						{title}
					</h2>
					<p className={styles.groupNote}>{note}</p>
				</div>
			</header>

			<ul className={styles.rows}>
				{items.map(({item, project, title: workTitle, changes, licenseLabel}) => (
					<li className={styles.row} key={item.id}>
						<div className={styles.rowMain}>
							{project ? (
								<Link href={`/cases/${item.slug}`} className={styles.project}>
									{project}
								</Link>
							) : null}
							<span className={styles.work}>{workTitle}</span>
							<span className={styles.author}>{item.author}</span>
						</div>
						<div className={styles.rowMeta}>
							<span className="tag">{licenseLabel}</span>
							<span className={`mono ${styles.changes}`}>{changes}</span>
							<span className={styles.rowLinks}>
								{item.sourceUrl ? (
									<a href={item.sourceUrl} target="_blank" rel="noreferrer">
										{labels.sourceLink}
										<ArrowIcon size={11} />
									</a>
								) : null}
								{item.licenseUrl ? (
									<a href={item.licenseUrl} target="_blank" rel="noreferrer">
										{labels.licenseLink}
										<ArrowIcon size={11} />
									</a>
								) : null}
								{item.slug ? (
									<Link href={`/cases/${item.slug}`}>
										{labels.projectLink}
										<ArrowIcon size={11} />
									</Link>
								) : null}
							</span>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
