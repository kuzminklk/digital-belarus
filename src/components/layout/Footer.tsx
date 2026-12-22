import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {localeNames, routing, type Locale} from '@/i18n/routing';
import {mainNav, site} from '@/lib/site';
import PixelMark from '@/components/brand/PixelMark';
import PixelType from '@/components/brand/PixelType';
import ArrowIcon from '@/components/ui/ArrowIcon';
import styles from './Footer.module.css';

type ServiceItem = {id: string; title: string};

export default async function Footer() {
	const t = await getTranslations();
	const services = await getTranslations('services');
	const pages = await getTranslations('pages');
	const locale = (await getLocale()) as Locale;
	const serviceItems = services.raw('items') as ServiceItem[];
	const year = new Date().getFullYear();

	return (
		<footer className={styles.footer}>
			<div className={`container ${styles.container}`}>
				<div className={styles.top}>
					<div className={styles.brandBlock}>
						<Link href="/" className={styles.brand}>
							<PixelMark size={40} tone="paper" />
							<PixelType
								locale={locale}
								name="header.brand"
								text={t('common.brand')}
								maxWidth={240}
								className={styles.brandType}
							/>
						</Link>
						<p className={styles.tagline}>{t('footer.tagline')}</p>
						<p className={styles.description}>{t('footer.description')}</p>
						<p className={styles.status}>
							<span className="status-dot" aria-hidden="true" />
							{t('footer.status')}
						</p>
					</div>

					<nav className={styles.column} aria-label={t('a11y.footerNav')}>
						<p className={`mono ${styles.columnTitle}`}>{t('footer.navLabel')}</p>
						<ul>
							{mainNav.map((item) => (
								<li key={item.key}>
									<Link href={item.href}>{t(`nav.${item.key}`)}</Link>
								</li>
							))}
							<li>
								<Link href="/contact">{t('nav.contact')}</Link>
							</li>
						</ul>
					</nav>

					<nav className={styles.column} aria-label={t('footer.servicesLabel')}>
						<p className={`mono ${styles.columnTitle}`}>{t('footer.servicesLabel')}</p>
						<ul>
							{serviceItems.slice(0, 5).map((item) => (
								<li key={item.id}>
									<Link href={`/services/${item.id}`}>{item.title}</Link>
								</li>
							))}
							<li>
								<Link href="/services">{pages('allServices')}</Link>
							</li>
						</ul>
					</nav>

					<div className={styles.column}>
						<p className={`mono ${styles.columnTitle}`}>{t('footer.contactsLabel')}</p>
						<ul>
							<li>
								<a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
							</li>
							<li>
								<a href={`mailto:${site.email}`}>{site.email}</a>
							</li>
							<li>
								<a href={site.telegram} target="_blank" rel="noreferrer">
									{t('contact.channels.telegramLabel')} · {site.telegramHandle}
								</a>
							</li>
							<li>
								<a href={site.github} target="_blank" rel="noreferrer">
									{t('contact.channels.githubLabel')}
								</a>
							</li>
							<li className={styles.mutedItem}>{t('footer.location')}</li>
						</ul>

						<ul className={styles.legalList}>
							<li>
								<Link href="/credits">{t('footer.creditsLink')}</Link>
							</li>
							<li>
								<Link href="/privacy">{t('footer.privacyLink')}</Link>
							</li>
							<li className={styles.mutedItem}>{t('footer.contract')}</li>
						</ul>

						<nav className={styles.locales} aria-label={t('a11y.languageSwitcher')}>
							{routing.locales.map((item) => (
								<Link
									key={item}
									href="/"
									locale={item}
									data-active={item === locale ? 'true' : undefined}
									aria-current={item === locale ? 'true' : undefined}
								>
									{localeNames[item].short}
								</Link>
							))}
						</nav>
					</div>
				</div>

				<p className={styles.imageCredits}>
					<span>IMAGERY — T. MARKINA / CC BY-SA 4.0 · ВАЛАЦУГА / CC BY-SA 3.0</span>
					<Link href="/credits">{t('footer.creditsLink')}</Link>
				</p>

				<div className={styles.wordmark}>
					<PixelType
						locale={locale}
						name="footer.brand"
						text={t('common.brand')}
						maxWidth={1600}
					/>
				</div>

				<div className={styles.bottom}>
					<p>{t('footer.rights', {year})}</p>
					<p className={styles.credit}>{t('footer.credit')}</p>
					<a href="#top" className={styles.toTop}>
						{t('footer.backToTop')}
						<ArrowIcon size={12} className={styles.toTopIcon} />
					</a>
				</div>
			</div>
		</footer>
	);
}
