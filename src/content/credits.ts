/** Public image and typeface credits rendered on /credits. Facts and URLs live here; framing copy lives in messages. */

export type CreditLicense =
	'public-domain' | 'cc0' | 'cc-by-sa-4.0' | 'cc-by-sa-3.0' | 'project' | 'own';

export type CreditChanges = 'pixel-art' | 'dither' | 'spiced';

export type CreditItem = {
	id: string;
	/** Case slug; when set, the localized project name and case link are shown. */
	slug?: string;
	title?: string;
	/** Message key used when the title needs localization (e.g. founder portrait). */
	titleKey?: 'founderPortrait';
	author: string;
	license: CreditLicense;
	licenseUrl?: string;
	sourceUrl?: string;
	changes: CreditChanges;
};

export const CC_LICENSE_URLS = {
	'cc-by-sa-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
	'cc-by-sa-3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
	cc0: 'https://creativecommons.org/publicdomain/zero/1.0/',
} as const;

export const SHARE_ALIKE_CREDITS: CreditItem[] = [
	{
		id: 'spadchyna',
		slug: 'spadchyna',
		title: 'Ceramic Wisents from Ivianiec, Valožyn District, Minsk Region, 1970s, Museum of Belarusian Folk Art',
		author: 'Tatiana Markina (Tess Mattew)',
		license: 'cc-by-sa-4.0',
		licenseUrl: CC_LICENSE_URLS['cc-by-sa-4.0'],
		sourceUrl:
			'https://commons.wikimedia.org/wiki/File:2024.11.03_Ceramic_Wisents_from_Ivianiec_Valo%C5%BEyn_District_Minsk_Region_1970s_Museum_Belarusian_Folk_Art.jpg',
		changes: 'pixel-art',
	},
	{
		id: 'tourist-volkovysk',
		slug: 'tourist-volkovysk',
		title: 'Swedish Hill in Volkovysk',
		author: 'Валацуга',
		license: 'cc-by-sa-3.0',
		licenseUrl: CC_LICENSE_URLS['cc-by-sa-3.0'],
		sourceUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%92%D0%B0%D1%9E%D0%BA%D0%B0%D0%B2%D1%8B%D1%81%D0%BA._%D0%A8%D0%B2%D0%B5%D0%B4%D1%81%D0%BA%D0%B0%D1%8F_%D0%B3%D0%B0%D1%80%D0%B0_(01).jpg',
		changes: 'pixel-art',
	},
];

export const PUBLIC_DOMAIN_CREDITS: CreditItem[] = [
	{
		id: 'hero-lunar',
		title: 'Apollo 17 Station 1 lunar panorama (AS17-136-20745–20759, EVA 1)',
		author: 'NASA',
		license: 'public-domain',
		sourceUrl: 'https://www.lpi.usra.edu/resources/apollo/frame/?AS17-136-20745',
		changes: 'dither',
	},
	{
		id: 'atlas',
		title: 'Harmonia Macrocosmica — Haemisphaerium Stellatum Australe Antiquum (1660)',
		author: 'Andreas Cellarius',
		license: 'public-domain',
		sourceUrl:
			'https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Haemisphaerium_Stellatum_Australe_Antiquum.jpg',
		changes: 'dither',
	},
	{
		id: 'rubens',
		slug: 'rubens',
		title: 'Landscape with a Rainbow (c. 1632–35)',
		author: 'Peter Paul Rubens',
		license: 'public-domain',
		sourceUrl:
			'https://commons.wikimedia.org/wiki/File:Rubens_Peter_Paul_-_Landscape_with_a_Rainbow.jpg',
		changes: 'pixel-art',
	},
	{
		id: 'central-park',
		slug: 'central-park',
		title: 'Cafe Interior with Coffee',
		author: 'Kavig624',
		license: 'cc0',
		licenseUrl: CC_LICENSE_URLS.cc0,
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cafe_Interior_with_Coffee.jpg',
		changes: 'pixel-art',
	},
];

export const PROJECT_MATERIAL_CREDITS: CreditItem[] = [
	{
		id: 'tavkor-plus',
		slug: 'tavkor-plus',
		title: 'AZS № 79, Vishnevka (2024), Tavkor Plus editorial photography',
		author: 'ООО «Тавкор Плюс»',
		license: 'project',
		changes: 'pixel-art',
	},
	{
		id: 'mell',
		slug: 'mell',
		title: 'Racked billiard balls and cue on billiard cloth',
		author: 'Mell / @cafe_mell_loungebar',
		license: 'project',
		changes: 'pixel-art',
	},
	{
		id: 'brows',
		slug: 'brows',
		title: 'Brow and eye close-up',
		author: '«Ох Брови» / @oh_bro.vi',
		license: 'project',
		changes: 'pixel-art',
	},
	{
		id: 'reforma',
		slug: 'reforma',
		title: 'Studio portrait',
		author: 'Reforma Salon',
		license: 'project',
		changes: 'pixel-art',
	},
	{
		id: 'day-night',
		slug: 'day-night',
		title: 'Sunlit salon interior',
		author: 'Day Night Salon',
		license: 'project',
		changes: 'pixel-art',
	},
	{
		id: 'happy-people',
		slug: 'happy-people',
		title: 'Lunch combo',
		author: 'Happy People Café',
		license: 'project',
		changes: 'pixel-art',
	},
];

export const STUDIO_CREDITS: CreditItem[] = [
	{
		id: 'accounting-volkovysk',
		slug: 'accounting-volkovysk',
		title: 'Signal Ledger signboard graphic',
		author: 'Digital Belarus',
		license: 'own',
		changes: 'pixel-art',
	},
	{
		id: 'yasna',
		slug: 'yasna',
		title: 'Forest photo story',
		author: 'Digital Belarus',
		license: 'own',
		changes: 'pixel-art',
	},
	{
		id: 'prabot',
		slug: 'prabot',
		title: 'Hand-built Telegram chat UI',
		author: 'Digital Belarus',
		license: 'own',
		changes: 'pixel-art',
	},
	{
		id: 'portrait',
		titleKey: 'founderPortrait',
		author: 'Digital Belarus',
		license: 'own',
		changes: 'spiced',
	},
];

export const TYPEFACES = [
	{
		name: 'Cormorant Garamond',
		roleKey: 'typefaceCormorant',
		licenseUrl: 'https://openfontlicense.org/',
		sourceUrl: 'https://github.com/CatharsisFonts/Cormorant',
	},
	{
		name: 'Handjet',
		roleKey: 'typefaceHandjet',
		licenseUrl: 'https://openfontlicense.org/',
		sourceUrl: 'https://fonts.google.com/specimen/Handjet',
	},
] as const;

export const CODE_REPOSITORY_URL = 'https://github.com/kuzminklk/digital-belarus';
