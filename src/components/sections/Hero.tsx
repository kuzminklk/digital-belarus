import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import PixelType from '@/components/brand/PixelType';
import ArrowIcon from '@/components/ui/ArrowIcon';
import styles from './Hero.module.css';

export default async function Hero() {
	const t = await getTranslations('hero');
	const locale = await getLocale();

	return (
		<section className={styles.hero} aria-labelledby="hero-title">
			<div className={`container ${styles.intro}`}>
				<div className={styles.topline}>
					<p className={styles.eyebrow}>
						<span className={styles.cross} aria-hidden="true" />
						{t('eyebrow')}
					</p>
					<p className={styles.status}>
						<span className="status-dot" aria-hidden="true" />
						{t('status')}
					</p>
				</div>

				<div className={styles.titleBlock}>
					<h1
						id="hero-title"
						className={styles.title}
						aria-label={`${t('titleLine1')} ${t('titleAccent')} ${t('titleLine2')}`}
					>
						<PixelType
							locale={locale}
							name="hero.line1"
							text={`${t('titleLine1')} ${t('titleAccent')}`}
							className={styles.line1}
						/>
						<PixelType
							locale={locale}
							name="hero.line2"
							text={t('titleLine2')}
							className={styles.line2}
						/>
					</h1>

					<div className={styles.underTitle}>
						<p className={styles.description}>{t('description')}</p>
						<div className={styles.ctas}>
							<Link href="/contact" className="btn btn--primary">
								{t('primaryCta')}
								<ArrowIcon />
							</Link>
							<Link href="/cases" className="btn btn--ghost">
								{t('secondaryCta')}
							</Link>
						</div>
					</div>
				</div>
			</div>

			<figure className={`container ${styles.mediaBlock}`}>
				<div className={styles.mediaFrame}>
					<Image
						src="/pixel/hero-lunar.png"
						alt=""
						fill
						priority
						unoptimized
						sizes="(max-width: 768px) 100vw, 90vw"
						className={styles.mediaImage}
					/>
					<div className={styles.hud} aria-hidden="true">
						<span className={styles.hudTopLeft}>BY · 2026</span>
						<span className={styles.hudBottomRight}>MINSK · {t('coordinates')}</span>
					</div>
				</div>
				<figcaption className={styles.caption}>
					<span>FIG. 01 — NASA / APOLLO 17 · PUBLIC DOMAIN</span>
					<span>{t('mapCaption')}</span>
				</figcaption>
			</figure>

			<div className={`container ${styles.bottom}`}>
				<a href="#work" className={styles.scroll}>
					<span>{t('scroll')}</span>
					<span className={styles.scrollLine} aria-hidden="true">
						<span />
					</span>
				</a>
			</div>
		</section>
	);
}
