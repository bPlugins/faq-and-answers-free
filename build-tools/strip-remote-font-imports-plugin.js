/**
 * Removes `@import url(https://fonts.googleapis.com/…)` from the emitted CSS.
 *
 * The admin dashboard styles come from the shared bpl-tools library
 * (bpl-tools/Admin/style.scss), which imports Roboto and Lato from Google
 * Fonts. Loaded as is, every visit to the plugin's dashboard would send the
 * administrator's IP address to Google without their consent. bpl-tools is
 * shared with other plugins, so it is not edited from here; instead this
 * build drops the remote import, and src/Admin/dashboard.scss sets the
 * dashboard to the system font stack WordPress uses for the rest of wp-admin.
 *
 * Only Google Fonts imports are removed, and only from CSS files. The block's
 * own Typography setting is unaffected: it adds a Google Fonts link at run
 * time, and only when someone picks a Google font for a block (documented in
 * readme.txt under External services).
 */
const REMOTE_FONT_IMPORT = /@import\s+url\(\s*["']?https?:\/\/fonts\.(?:googleapis|gstatic)\.com\/[^)]*\)\s*;?/g;

class StripRemoteFontImportsPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('StripRemoteFontImportsPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'StripRemoteFontImportsPlugin',
					// After CSS is extracted and minimized, so nothing adds it back.
					stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.css')) {
							continue;
						}

						const css = assets[name].source().toString();

						if (!REMOTE_FONT_IMPORT.test(css)) {
							continue;
						}

						REMOTE_FONT_IMPORT.lastIndex = 0;
						compilation.updateAsset(name, new sources.RawSource(css.replace(REMOTE_FONT_IMPORT, '')));
					}
				}
			);
		});
	}
}

module.exports = StripRemoteFontImportsPlugin;
