import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import type {ServiceItem} from './Services';
import styles from './PriceList.module.css';

type PriceListProps = {
	items: ServiceItem[];
	/** Optional compact mode for the home page. */
	dense?: boolean;
};

/** Shared service price list used on the home page and /pricing. */
export default function PriceList({items, dense = false}: PriceListProps) {
	return (
		<ol className={`${styles.list} ${dense ? styles.dense : ''}`}>
			{items.map((item, index) => (
				<li key={item.id}>
					<Link href={`/services/${item.id}`} className={styles.row}>
						<span className={`mono ${styles.index}`} aria-hidden="true">
							{String(index + 1).padStart(2, '0')}
						</span>
						<span className={styles.title}>{item.title}</span>
						<span className={`mono ${styles.term}`}>{item.term}</span>
						<span className={styles.price}>{item.price}</span>
						<ArrowIcon size={12} className={styles.arrow} />
					</Link>
				</li>
			))}
		</ol>
	);
}
