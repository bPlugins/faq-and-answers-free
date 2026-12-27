/**
 * Brings the icon picker's three icon sets up to the versions in package.json.
 *
 * Why this exists
 * ---------------
 * The picker comes from the shared bpl-tools library, which carries its icon
 * sets as JSON files made from older releases of Font Awesome, Bootstrap Icons
 * and Lucide. This loader runs on those files at build time and replaces every
 * drawing with the one of the release named in this plugin's package.json, so
 * a new release needs only an `npm install`. Nothing in bpl-tools is edited.
 *
 * What it does not change
 * -----------------------
 * - FAQs already saved: a block stores the icon itself (its SVG), not a name.
 * - The names and search words of the picker: they stay, new ones are added.
 * - An icon its set has dropped since: it stays in the picker as it was.
 *
 * Runs before json-chunks-loader; see webpack.config.js.
 */
const fs = require('fs');
const path = require('path');

const packages = path.resolve(__dirname, '../node_modules');

/** Old Font Awesome labels that share nothing with today's name or label. */
const FONT_AWESOME_NAMES = {
	'App.net': 'adn',
	'iOS App Store': 'app-store-ios',
	'Apper Systems AB': 'apper',
	'Asymmetrik, Ltd.': 'asymmetrik',
	'Amazon Web Services (AWS)': 'aws',
	'Mug Empty': 'beer-mug-empty',
	'Font Awesome Black Tie': 'black-tie',
	'Büromöbel-Experte GmbH & Co. KG.': 'buromobelexperte',
	'Amazon Pay Credit Card': 'cc-amazon-pay',
	'Apple Pay Credit Card': 'cc-apple-pay',
	'Diner\'s Club Credit Card': 'cc-diners-club',
	'Discover Credit Card': 'cc-discover',
	'JCB Credit Card': 'cc-jcb',
	'MasterCard Credit Card': 'cc-mastercard',
	'Paypal Credit Card': 'cc-paypal',
	'Stripe Credit Card': 'cc-stripe',
	'Visa Credit Card': 'cc-visa',
	'cloudscale.ch': 'cloudscale',
	'Creative Commons Attribution': 'creative-commons-by',
	'Creative Commons Noncommercial': 'creative-commons-nc',
	'Creative Commons Noncommercial (Euro Sign)': 'creative-commons-nc-eu',
	'Creative Commons Noncommercial (Yen Sign)': 'creative-commons-nc-jp',
	'Creative Commons No Derivative Works': 'creative-commons-nd',
	'Creative Commons Public Domain': 'creative-commons-pd',
	'Alternate Creative Commons Public Domain': 'creative-commons-pd-alt',
	'Creative Commons Share Alike': 'creative-commons-sa',
	'Creative Commons Sampling +': 'creative-commons-sampling-plus',
	'Creative Commons CC0': 'creative-commons-zero',
	'CSS 3 Logo': 'css3',
	'Alternate CSS3 Logo': 'css3-alt',
	'Dungeons & Dragons': 'd-and-d',
	'D&D Beyond': 'd-and-d-beyond',
	'Digg Logo': 'digg',
	'Drupal Logo': 'drupal',
	'Edge Browser': 'edge',
	'Edge Legacy Browser': 'edge-legacy',
	'Galactic Empire': 'empire',
	'Envira Gallery': 'envira',
	'Alternate First Order': 'first-order-alt',
	'Alternate Fort Awesome': 'fort-awesome-alt',
	'GG Currency': 'gg',
	'GG Currency Circle': 'gg-circle',
	'Alternate GitHub': 'github-alt',
	Go: 'golang',
	'Google Logo': 'google',
	'Gratipay (Gittip)': 'gratipay',
	'Gripfire, Inc.': 'gripfire',
	'Hive Blockchain Network': 'hive',
	'HTML 5 Logo': 'html5',
	Jenkis: 'jenkins',
	'Joomla Logo': 'joomla',
	'JavaScript (JS)': 'js',
	'Material Design for Bootstrap': 'mdb',
	MRT: 'medrt',
	'Node.js JS': 'node-js',
	'Open Source Initiative': 'osi',
	'page4 Corporation': 'page4',
	'Pied Piper Logo': 'pied-piper',
	'Alternate Pied Piper Logo (Old)': 'pied-piper-alt',
	'Pied Piper Hat (Old)': 'pied-piper-hat',
	'Pied Piper PP Logo (Old)': 'pied-piper-pp',
	'Rebel Alliance': 'rebel',
	'Rev.io': 'rev',
	'Slack Logo': 'slack',
	'Pied Piper Square Logo (Old)': 'square-pied-piper',
	'StumbleUpon Logo': 'stumbleupon',
	'Uncharted Software': 'uncharted',
	'Unity 3D': 'unity',
	'United States Postal Service': 'usps',
	'us-Sunnah Foundation': 'ussunnah',
	'Weixin (WeChat)': 'weixin',
	'WordPress Logo': 'wordpress',
	'Yahoo Logo': 'yahoo',
};

const normalize = (text) => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');

const inner = (svg) => svg
	.replace(/<!--[\s\S]*?-->/g, '')
	.replace(/^[\s\S]*?<svg[^>]*>/, '')
	.replace(/<\/svg>[\s\S]*$/, '')
	.replace(/\s*\n\s*/g, '');

/**
 * Font Awesome's file has fill="currentColor" on the path, which would win
 * over the block's icon color. The older drawings had none.
 *
 * @param {string} raw SVG from the package.
 * @return {string} SVG as the picker has always stored it.
 */
const fontAwesomeSvg = (raw) => raw.replace(/ fill="currentColor"/g, '').replace(/"/g, '\'');

const fontAwesome = (icons) => {
	const all = JSON.parse(fs.readFileSync(path.join(packages, '@fortawesome/fontawesome-free/metadata/icon-families.json'), 'utf8'));
	const byLabel = {};

	Object.entries(all).forEach(([name, icon]) => {
		// The icon's own name goes first, so an alias never takes it over.
		[name, icon.label].forEach((key) => {
			byLabel[normalize(key)] = byLabel[normalize(key)] || name;
		});
	});
	Object.entries(all).forEach(([name, icon]) => {
		(icon.aliases?.names || []).forEach((alias) => {
			byLabel[normalize(alias)] = byLabel[normalize(alias)] || name;
		});
	});

	const svgs = (name) => Object.fromEntries(
		Object.entries(all[name].svgs.classic).map(([style, svg]) => [style, fontAwesomeSvg(svg.raw)])
	);
	const used = new Set();

	const updated = icons.map((icon) => {
		const name = FONT_AWESOME_NAMES[icon.label] || byLabel[normalize(icon.label)];

		if (!name || !all[name]) {
			return icon;
		}

		used.add(name);

		return {
			...icon,
			terms: [...new Set([...(icon.terms || []), name, ...(all[name].search?.terms || [])].map(String))],
			svg: { ...icon.svg, ...svgs(name) },
		};
	});

	const added = Object.keys(all).filter((name) => !used.has(name)).map((name) => ({
		terms: [...new Set([name, ...(all[name].search?.terms || [])].map(String))],
		label: all[name].label,
		svg: svgs(name),
	}));

	return [...updated, ...added];
};

const bootstrap = (icons) => {
	const dir = path.join(packages, 'bootstrap-icons/icons');
	const names = fs.readdirSync(dir).map((file) => file.replace(/\.svg$/, ''));
	const svg = (name) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='${name}'>${inner(fs.readFileSync(path.join(dir, `${name}.svg`), 'utf8')).replace(/"/g, '\'')}</svg>`;
	const known = new Set(icons.map((icon) => icon.label));

	return [
		...icons.map((icon) => names.includes(icon.label)
			? { ...icon, svg: Object.fromEntries(Object.keys(icon.svg).map((style) => [style, svg(icon.label)])) }
			: icon),
		...names.filter((name) => !known.has(name)).map((name) => ({
			terms: [name.replace(/-/g, ' ')],
			label: name,
			svg: { [/-fill(-|$)/.test(name) ? 'fill' : 'regular']: svg(name) },
		})),
	];
};

const lucide = (icons) => {
	const dirs = ['lucide-static/icons', '@lucide/lab/icons'].map((dir) => path.join(packages, dir));

	return icons.map((icon) => {
		const file = dirs.map((dir) => path.join(dir, `${icon.label}.svg`)).find((candidate) => fs.existsSync(candidate));

		return file
			// The opening tag stays: size, stroke and classes are the picker's own.
			? { ...icon, svg: { regular: `${icon.svg.regular.match(/^<svg[^>]*>/)[0]}${inner(fs.readFileSync(file, 'utf8'))}</svg>` } }
			: icon;
	});
};

const SETS = {
	'font-awesome.json': fontAwesome,
	'bootstrap.json': bootstrap,
	'lucidicons.json': lucide,
};

module.exports = function updateIconsLoader(source) {
	const update = SETS[path.basename(this.resourcePath)];

	if (!update) {
		throw new Error(`update-icons-loader: unknown icon set ${this.resourcePath}`);
	}

	// A new package version changes this file, which makes webpack's cache rebuild.
	this.addDependency(path.resolve(__dirname, '../package-lock.json'));

	return JSON.stringify(update(JSON.parse(source)));
};
