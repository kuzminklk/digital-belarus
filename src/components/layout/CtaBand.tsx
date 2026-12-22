import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import {site} from '@/lib/site';
import styles from './CtaBand.module.css';

type CtaBandProps = {
	/** Paper surface by default; `primary` is used when the preceding block is paper. */
	tone?: 'paper' | 'primary';
};

export default async function CtaBand({tone = 'paper'}: CtaBandProps) {
	const pages = await getTranslations('pages');
	const common = await getTranslations('common');

	return (
		<section className={`${tone === 'paper' ? 'on-paper' : ''} ${styles.band}`}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.copy}>
					<h2 className={styles.title}>{pages('startProject')}</h2>
					<p className={styles.intro}>{pages('ctaIntro')}</p>
				</div>
				<div className={styles.actions}>
					<Link href="/contact" className="btn btn--primary">
						{common('ctaDiscuss')}
						<ArrowIcon />
					</Link>
					<a
						href={site.telegram}
						target="_blank"
						rel="noreferrer"
						className="link-underline"
					>
						{common('ctaContact')}
						<ArrowIcon size={12} />
					</a>
				</div>
			</div>
		</section>
	);
}
