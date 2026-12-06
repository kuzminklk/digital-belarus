'use client';

import {useMemo, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import ArrowIcon from '@/components/ui/ArrowIcon';
import {
	calculateEstimate,
	formatInteger,
	scalePrice,
	type EstimateLine,
	type EstimateScale,
} from '@/lib/estimate';
import styles from './PricingCalculator.module.css';

/** Interactive estimator for Belarusian regional/business scale and 10 studio services. */
export default function CalculatorSheet() {
	const locale = useLocale();
	const t = useTranslations('pricing.calculator');
	const scales = t.raw('scales') as EstimateScale[];
	const types = t.raw('types') as EstimateLine[];
	const options = t.raw('options') as EstimateLine[];
	const supportOptions = t.raw('supportOptions') as EstimateLine[];

	const defaultScaleId = scales[1]?.id ?? scales[0]?.id ?? 'minsk';
	const defaultTypeId = types[0]?.id ?? 'websites';
	const defaultSupportId = supportOptions[0]?.id ?? 'included';

	const [scaleId, setScaleId] = useState(defaultScaleId);
	const [typeId, setTypeId] = useState(defaultTypeId);
	const [optionIds, setOptionIds] = useState<string[]>([]);
	const [supportId, setSupportId] = useState(defaultSupportId);

	const estimate = useMemo(
		() =>
			calculateEstimate(
				{scaleId, typeId, optionIds, supportId},
				{scales, types, options, supportOptions},
			),
		[scales, types, options, supportOptions, scaleId, typeId, optionIds, supportId],
	);

	const currency = t('currency');
	const multiplier = estimate.scale.multiplier;

	function toggleOption(id: string) {
		setOptionIds((prev) =>
			prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
		);
	}

	function handleReset() {
		setScaleId(defaultScaleId);
		setTypeId(defaultTypeId);
		setOptionIds([]);
		setSupportId(defaultSupportId);
	}

	return (
		<form
			className={styles.layout}
			onSubmit={(e) => e.preventDefault()}
			aria-label={t('label')}
		>
			<div className={styles.form}>
				<fieldset className={styles.group}>
					<legend className={styles.legend}>
						<span className={styles.mark} aria-hidden="true" />
						{t('scaleLabel')}
					</legend>
					<div className={styles.scaleList}>
						{scales.map((item) => {
							const active = scaleId === item.id;
							return (
								<label
									key={item.id}
									className={`${styles.scaleRow} ${active ? styles.active : ''}`}
								>
									<input
										type="radio"
										name="estimate-scale"
										value={item.id}
										checked={active}
										onChange={() => setScaleId(item.id)}
										className={styles.input}
									/>
									<div className={styles.scaleHead}>
										<span className={styles.scaleBadge}>{item.badge}</span>
									</div>
									<span className={styles.rowTitle}>{item.label}</span>
									<span className={styles.scaleHint}>{item.description}</span>
								</label>
							);
						})}
					</div>
				</fieldset>

				<fieldset className={styles.group}>
					<legend className={styles.legend}>
						<span className={styles.mark} aria-hidden="true" />
						{t('typesLabel')}
					</legend>
					<div className={styles.typeList}>
						{types.map((item) => {
							const active = typeId === item.id;
							const displayedPrice = scalePrice(item.price, multiplier);
							return (
								<label
									key={item.id}
									className={`${styles.typeRow} ${active ? styles.active : ''}`}
								>
									<input
										type="radio"
										name="estimate-type"
										value={item.id}
										checked={active}
										onChange={() => setTypeId(item.id)}
										className={styles.input}
									/>
									<span className={styles.rowTitle}>{item.label}</span>
									<span className={styles.rowPrice}>
										{t('fromLabel')} {formatInteger(displayedPrice, locale)}{' '}
										{currency}
									</span>
								</label>
							);
						})}
					</div>
				</fieldset>

				<fieldset className={styles.group}>
					<legend className={styles.legend}>
						<span className={styles.mark} aria-hidden="true" />
						{t('optionsLabel')}
					</legend>
					<div className={styles.optionList}>
						{options.map((item) => {
							const active = optionIds.includes(item.id);
							const displayedPrice = scalePrice(item.price, multiplier);
							return (
								<label
									key={item.id}
									className={`${styles.optionRow} ${active ? styles.active : ''}`}
								>
									<input
										type="checkbox"
										value={item.id}
										checked={active}
										onChange={() => toggleOption(item.id)}
										className={styles.input}
									/>
									<span className={styles.check} aria-hidden="true" />
									<span className={styles.rowTitle}>{item.label}</span>
									<span className={styles.rowPrice}>
										+ {formatInteger(displayedPrice, locale)} {currency}
									</span>
								</label>
							);
						})}
					</div>
				</fieldset>

				<fieldset className={styles.group}>
					<legend className={styles.legend}>
						<span className={styles.mark} aria-hidden="true" />
						{t('supportLabel')}
					</legend>
					<div className={styles.supportList}>
						{supportOptions.map((item) => {
							const active = supportId === item.id;
							return (
								<label
									key={item.id}
									className={`${styles.supportRow} ${active ? styles.active : ''}`}
								>
									<input
										type="radio"
										name="estimate-support"
										value={item.id}
										checked={active}
										onChange={() => setSupportId(item.id)}
										className={styles.input}
									/>
									<span className={styles.rowTitle}>{item.label}</span>
									<span className={styles.rowPrice}>
										{item.price > 0
											? `+ ${formatInteger(item.price, locale)} ${currency}`
											: `0 ${currency}`}
									</span>
								</label>
							);
						})}
					</div>
				</fieldset>
			</div>

			<aside className={`panel ${styles.result}`} aria-live="polite">
				<div className={styles.resultHead}>
					<p className={`mono ${styles.resultTitle}`}>{t('resultTitle')}</p>
					<span className={`mono ${styles.resultBadge}`}>{estimate.scale.badge}</span>
				</div>

				<dl className={styles.summary}>
					<div className={styles.summaryRow}>
						<dt>{t('scaleSummaryLabel')}</dt>
						<dd>{estimate.scale.label}</dd>
					</div>
					<div className={styles.summaryRow}>
						<dt>{t('selected')}</dt>
						<dd>
							{estimate.type.label}
							{estimate.options.length > 0 ? ` + ${estimate.options.length}` : ''}
						</dd>
					</div>
					<div className={styles.summaryRow}>
						<dt>{t('termLabel')}</dt>
						<dd>{t('term', {days: estimate.days})}</dd>
					</div>
				</dl>

				<div className={styles.totalBlock}>
					<p className={`mono ${styles.totalLabel}`}>{t('totalLabel')}</p>
					<p className={styles.totalLine}>
						<span className={styles.from}>{t('fromLabel')}</span>
						<strong className={styles.total}>
							{formatInteger(estimate.price, locale)} {currency}
						</strong>
					</p>
				</div>

				<p className={styles.disclaimer}>{t('disclaimer')}</p>

				<div className={styles.actions}>
					<Link href="/contact" className={styles.ctaBtn}>
						<span>{t('cta')}</span>
						<ArrowIcon />
					</Link>
					<button type="button" onClick={handleReset} className={styles.resetBtn}>
						{t('reset')}
					</button>
				</div>
			</aside>
		</form>
	);
}
