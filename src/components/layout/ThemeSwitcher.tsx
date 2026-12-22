'use client';

import {useSyncExternalStore} from 'react';
import {useTranslations} from 'next-intl';
import styles from './ThemeSwitcher.module.css';

type Theme = 'dark' | 'light';

type ThemeSwitcherProps = {
	variant?: 'header' | 'panel';
};

const STORAGE_KEY = 'db-theme';
const THEME_EVENT = 'db-theme-change';

function getSnapshot(): Theme {
	if (typeof document === 'undefined') return 'dark';
	return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function subscribe(callback: () => void): () => void {
	if (typeof window === 'undefined') return () => {};
	const media = window.matchMedia('(prefers-color-scheme: light)');

	const onMediaChange = () => {
		try {
			const stored = window.localStorage.getItem(STORAGE_KEY);
			if (stored === 'light' || stored === 'dark') return;
		} catch {
			// Ignore storage errors and follow system preference.
		}
		document.documentElement.dataset.theme = media.matches ? 'light' : 'dark';
		callback();
	};

	const onStorage = (event: StorageEvent) => {
		if (event.key !== STORAGE_KEY) return;
		const next: Theme =
			event.newValue === 'light' || event.newValue === 'dark'
				? event.newValue
				: media.matches
					? 'light'
					: 'dark';
		document.documentElement.dataset.theme = next;
		callback();
	};

	window.addEventListener(THEME_EVENT, callback);
	window.addEventListener('storage', onStorage);
	media.addEventListener('change', onMediaChange);

	return () => {
		window.removeEventListener(THEME_EVENT, callback);
		window.removeEventListener('storage', onStorage);
		media.removeEventListener('change', onMediaChange);
	};
}

function PixelThemeGlyph({theme}: {theme: Theme}) {
	if (theme === 'light') {
		/* Crisp 14x14 pixel sun (active daylight theme) */
		return (
			<svg
				className={styles.glyph}
				width={14}
				height={14}
				viewBox="0 0 14 14"
				shapeRendering="crispEdges"
				aria-hidden="true"
			>
				<rect x={6} y={0} width={2} height={2} fill="var(--accent-text)" />
				<rect x={6} y={12} width={2} height={2} fill="var(--accent-text)" />
				<rect x={0} y={6} width={2} height={2} fill="var(--accent-text)" />
				<rect x={12} y={6} width={2} height={2} fill="var(--accent-text)" />
				<rect x={2} y={2} width={1} height={1} fill="var(--accent-text)" />
				<rect x={11} y={2} width={1} height={1} fill="var(--accent-text)" />
				<rect x={2} y={11} width={1} height={1} fill="var(--accent-text)" />
				<rect x={11} y={11} width={1} height={1} fill="var(--accent-text)" />
				<rect x={4} y={4} width={6} height={6} fill="currentColor" />
				<rect x={5} y={3} width={4} height={8} fill="currentColor" />
				<rect x={3} y={5} width={8} height={4} fill="currentColor" />
			</svg>
		);
	}

	/* Crisp 14x14 pixel crescent moon (active night theme) */
	return (
		<svg
			className={styles.glyph}
			width={14}
			height={14}
			viewBox="0 0 14 14"
			shapeRendering="crispEdges"
			aria-hidden="true"
		>
			<rect x={5} y={2} width={4} height={2} fill="currentColor" />
			<rect x={3} y={4} width={4} height={2} fill="currentColor" />
			<rect x={2} y={6} width={4} height={2} fill="currentColor" />
			<rect x={3} y={8} width={4} height={2} fill="currentColor" />
			<rect x={5} y={10} width={5} height={2} fill="currentColor" />
			<rect x={9} y={9} width={2} height={2} fill="currentColor" />
			<rect x={10} y={3} width={2} height={2} fill="var(--accent-text)" />
		</svg>
	);
}

export default function ThemeSwitcher({variant = 'header'}: ThemeSwitcherProps) {
	const t = useTranslations('a11y');
	const theme = useSyncExternalStore<Theme>(subscribe, getSnapshot, () => 'dark');

	const toggle = () => {
		const next: Theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = next;
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage errors in restricted browsing modes.
		}
		window.dispatchEvent(new Event(THEME_EVENT));
	};

	const action = theme === 'dark' ? t('switchToLight') : t('switchToDark');
	const text = theme === 'dark' ? t('themeDark') : t('themeLight');
	// Include the visible state in the accessible name (WCAG 2.5.3).
	const label = `${text} — ${action}`;

	return (
		<button
			type="button"
			className={`${styles.button} ${variant === 'panel' ? styles.panel : ''}`}
			onClick={toggle}
			aria-label={label}
			aria-pressed={theme === 'light'}
			title={action}
		>
			<PixelThemeGlyph theme={theme} />
			<span className={styles.label}>{text}</span>
		</button>
	);
}
