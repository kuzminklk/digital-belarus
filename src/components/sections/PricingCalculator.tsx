import {getTranslations} from 'next-intl/server';
import CalculatorSheet from './CalculatorSheet';
import styles from './PricingCalculator.module.css';

export default async function PricingCalculator() {
	const t = await getTranslations('pricing.calculator');

	return (
		<section
			id="calculator"
			className={`section section--flush-top ${styles.calculator}`}
			aria-label={t('label')}
		>
			<div className="container">
				<CalculatorSheet />
			</div>
		</section>
	);
}
