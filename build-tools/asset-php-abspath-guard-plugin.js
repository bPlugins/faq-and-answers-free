/**
 * Adds the ABSPATH guard to the generated build/*.asset.php files.
 *
 * Every PHP file in the plugin starts with
 *	if ( ! defined( 'ABSPATH' ) ) { exit; }
 * so it does nothing when it is requested directly. The *.asset.php files are
 * written by @wordpress/scripts (DependencyExtractionWebpackPlugin) and do not
 * have it, so Plugin Check reports them. This adds the line after `<?php` when
 * the build writes them. The array the files return is not changed, and the
 * plugin still reads them with `include` as before.
 *
 * Runs at the last processAssets stage, after the asset files are emitted.
 */
const GUARD = "if ( ! defined( 'ABSPATH' ) ) { exit; }";

const addGuard = (php) => {
	if (php.includes('ABSPATH') || !/^\s*<\?php/.test(php)) {
		return php;
	}

	return php.replace(/^\s*<\?php\s*/, `<?php\n${GUARD}\n\n`);
};

class AssetPhpAbspathGuardPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('AssetPhpAbspathGuardPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'AssetPhpAbspathGuardPlugin',
					stage: Compilation.PROCESS_ASSETS_STAGE_REPORT,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.asset.php')) {
							continue;
						}

						const source = assets[name].source().toString();
						const guarded = addGuard(source);

						if (guarded !== source) {
							compilation.updateAsset(name, new sources.RawSource(guarded));
						}
					}
				}
			);
		});
	}
}

module.exports = AssetPhpAbspathGuardPlugin;
module.exports.addGuard = addGuard;
