const fs = require('fs');
const path = require('path');

const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const MaxLineLengthPlugin = require('./build-tools/max-line-length-plugin');
const StripRemoteFontImportsPlugin = require('./build-tools/strip-remote-font-imports-plugin');
const StripProLabelCssPlugin = require('./build-tools/strip-pro-label-css-plugin');
const ScopeEditorCssPlugin = require('./build-tools/scope-editor-css-plugin');
const PrefixKeyframesPlugin = require('./build-tools/prefix-keyframes-plugin');
const AssetPhpAbspathGuardPlugin = require('./build-tools/asset-php-abspath-guard-plugin');

/**
 * Minified output, but wrapped instead of one endless line.
 *
 * Terser puts an entire entry on a single line by default, and build/index.js
 * came out as one 4.5 MB line. That is valid JavaScript and browsers do not
 * care, but anything that reads code line by line does: the plugin review's
 * automated scanner has a per-line budget and simply skipped the file, which
 * is reported back as a finding rather than as a pass.
 *
 * max_line_len only allows a line break where one is already legal, between
 * statements. Nothing is renamed, reordered or left unminified — the cost is
 * the newline bytes themselves, a fraction of a percent of the bundle.
 *
 * The other three options are copied from
 * @wordpress/scripts/config/webpack.config.js. They have to be repeated here
 * because `optimization.minimizer` below replaces theirs outright, and without
 * them the `translators:` comments that `npm run i18n-pot` collects are
 * stripped and the i18n function names are free to be mangled.
 */
const minifyJs = new TerserPlugin({
	parallel: true,
	terserOptions: {
		format: {
			comments: /translators:/i,
			max_line_len: 500,
		},
		compress: {
			passes: 2,
		},
		mangle: {
			reserved: ['__', '_n', '_nx', '_x'],
		},
	},
	extractComments: false,
});

/**
 * The Template Library button is a thin wrapper around bpl-tools/TemplateLibrary.
 *
 * That shared component is not in every checkout, and importing something that
 * is not there fails the whole build rather than just that entry — so the entry
 * is only added once the component exists. It switches itself on the moment
 * bpl-tools gains it, and includes/Templates/Templates.php only enqueues the
 * bundle if the build actually produced one.
 */
const sharedTemplateLibrary = path.resolve(__dirname, '../bpl-tools/TemplateLibrary');
const hasSharedTemplateLibrary = ['', '.js', '/index.js'].some(suffix => fs.existsSync(sharedTemplateLibrary + suffix));

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: "./src/shortcode/shortcode.js",
		"admin-dashboard": "./src/Admin/dashboard.js",
		...(hasSharedTemplateLibrary ? { "template-library": "./src/template-library/index.js" } : {}),
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		/*
		 * Guards the two settings below that keep the bundle reviewable — the
		 * Terser max_line_len and the json-chunks-loader rule. Either one can be
		 * lost by an innocent looking edit, and the build would still succeed and
		 * still look fine; the release would just be rejected again a few days
		 * later. This turns that into a failed build instead.
		 */
		new MaxLineLengthPlugin({ limit: 100000 }),
		// No Google Fonts request from the admin dashboard; see the plugin file.
		new StripRemoteFontImportsPlugin(),
		// No Pro badge styles in the free plugin; see the plugin file.
		new StripProLabelCssPlugin(),
		// Editor CSS only for this block, not every block; see the plugin file.
		new ScopeEditorCssPlugin(),
		// Own names for the bpl-tools @keyframes; see the plugin file.
		new PrefixKeyframesPlugin(),
		// ABSPATH guard in build/*.asset.php; see the plugin file.
		new AssetPhpAbspathGuardPlugin()
	],
	/*
	 * The libraries bpl-tools files import (@dnd-kit/*, immer) always come
	 * from this plugin's own node_modules, also when bpl-tools has a
	 * node_modules of its own. Their exact versions are pinned in package.json /
	 * package-lock.json and named in readme.txt (Credits), so `npm ci` here
	 * rebuilds the same /build without installing anything in bpl-tools, whose
	 * package.json pins no version.
	 *
	 * Only these names are pinned (alias). Every other package resolves the
	 * usual way, upwards from the importing file, so a library keeps its own
	 * nested dependency: React Router gets its cookie 1.x from
	 * node_modules/react-router/node_modules, not the old cookie 0.4.2 the
	 * build tools install at the top level. The plugin's node_modules is also
	 * the last fallback, for a bpl-tools import when bpl-tools has none.
	 */
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...(defaultConfig.resolve?.alias || {}),
			...Object.fromEntries(
				['immer', '@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities', '@dnd-kit/modifiers', '@dnd-kit/accessibility']
					.map(name => [name, path.resolve(__dirname, 'node_modules', name)])
			),
		},
		modules: ['node_modules', path.resolve(__dirname, 'node_modules')],
	},
	module: {
		...defaultConfig.module,
		rules: [
			/*
			 * The icon sets IconLibrary imports are megabytes each, and webpack's
			 * built in JSON handling turns each one into a single object literal —
			 * one expression, which Terser cannot break across lines however it is
			 * configured. This loader emits them as statements instead, so the
			 * minified bundle has no unreadably long line in it. The imported value
			 * is unchanged; see build-tools/json-chunks-loader.js.
			 *
			 * First in the list, and typed javascript/auto, so it wins over the JSON
			 * module type webpack would otherwise apply.
			 */
			{
				test: /[\\/]IconLibrary[\\/]icons[\\/][^\\/]+\.json$/,
				type: 'javascript/auto',
				use: [
					path.resolve(__dirname, 'build-tools/json-chunks-loader.js'),
					// Runs first: today's drawings from the icon packages in package.json.
					path.resolve(__dirname, 'build-tools/update-icons-loader.js'),
				],
			},
			// Crown, key and padlock drawings this plugin never shows; see the loader.
			{
				test: /[\\/]bpl-tools[\\/](?:Admin[\\/])?utils[\\/]icons\.js$/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'build-tools/drop-unused-icons-loader.js')],
			},
			// A file request in the shared SVG sanitizer this plugin never makes; see the loader.
			{
				test: /[\\/]bpl-tools[\\/]utils[\\/]common\.js$/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'build-tools/drop-svg-file-fetch-loader.js')],
			},
			// Default texts of the shared Pricing page this plugin replaces; see the loader.
			{
				test: /[\\/]bpl-tools[\\/]Admin[\\/]Pricing[\\/]Base\.js$/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'build-tools/drop-pricing-defaults-loader.js')],
			},
      ...defaultConfig.module.rules, // text domain: see babel.config.js
      {
        // bpl-tools doesn't declare "sideEffects" in its package.json, so
        // webpack conservatively assumes every file there has side effects
        // and keeps every re-export in Components/index.js reachable, even
        // ones nothing imports anymore (e.g. IconLibrary, now loaded here
        // only via a dynamic import() — see IconSep.js). That alone was
        // keeping ~3.3MB of bundled icon-set JSON stuck in the main index.js
        // chunk. This tells webpack it's safe to tree-shake unused re-exports
        // out of that one barrel file, for this build only; it does not
        // modify bpl-tools itself, so nothing else consuming that package is
        // affected. The barrel's own `import './style.scss'` is unaffected
        // since this project does use other named exports from it.
        test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/,
        sideEffects: false,
      },
    ],
	},
	/*
	 * Deliberately not spread from defaultConfig.
	 *
	 * wp-scripts' optimization carries a splitChunks cacheGroup that pulls every
	 * style.scss into a chunk of its own, named style-<entry>.css. src/style.scss
	 * would land in style-view.css, and block.json asks for "style":
	 * "file:./view.css" — so restoring the default here renames the file the
	 * block loads its front end CSS from and the block ships unstyled.
	 *
	 * Only the minimizer is set, which is what keeps the line length in check.
	 */
	optimization: {
		minimizer: [minifyJs],
	}
};