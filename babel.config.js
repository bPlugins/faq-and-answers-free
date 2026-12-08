/**
 * Translations, as bpl-tools 2.0 sets them up (see ../bpl-tools/i18n/readme.md).
 *
 * 1. babel-plugin-text-domain gives every __() call under bpl-tools this
 *    plugin's text domain, so the shared components are translated with the
 *    plugin's own language files. Must come before makepot.
 * 2. babel-plugin-makepot writes languages/faq-and-answers-js.pot while the
 *    plugin builds. `wp i18n make-pot` cannot read build/index.js, so this is
 *    where the editor strings come from. Build cold first: npm run clean:cache.
 *    It is only an intermediate file: `npm run i18n` merges it into
 *    languages/faq-and-answers.pot and then deletes it. The plugin ships that
 *    one POT; translations come from translate.wordpress.org language packs.
 *    (`npm start` writes it again while it runs, so stop the watcher and run
 *    `npm run i18n` before zipping.)
 */
module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'faq-and-answers' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/faq-and-answers-js.pot' }]
	]
};
