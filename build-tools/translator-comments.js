/**
 * Gives the extracted comments in the build-time JS POT their "translators:"
 * prefix back, so `wp i18n make-pot --merge` sees one comment per string.
 *
 * @wordpress/babel-plugin-makepot extracts only translator comments, but writes
 * them without the prefix ("#. %s: Plugin name."), while wp-cli keeps it when
 * it scans the bundles it can read (admin-dashboard.js, template-library.js):
 * "#. translators: %s: Plugin name.". The same string then has "2 different
 * translator comments" and make-pot warns about every one of them.
 *
 * Usage, after normalize-js-pot.js: node build-tools/translator-comments.js <text-domain>
 * Runs in place on languages/<text-domain>-js.pot.
 */
const fs = require('fs');
const path = require('path');

const domain = process.argv[2];

if (!domain) {
	// eslint-disable-next-line no-console
	console.error('Usage: node build-tools/translator-comments.js <text-domain>');
	process.exit(1);
}

const potPath = path.join(process.cwd(), 'languages', `${domain}-js.pot`);
const pot = fs.readFileSync(potPath, 'utf8');

let fixed = 0;
const out = pot.replace(/^#\. (?!translators:)(.*)$/gim, (line, comment) => {
	fixed++;
	return `#. translators: ${comment}`;
});

fs.writeFileSync(potPath, out);

// eslint-disable-next-line no-console
console.log(`Translator comments: prefixed ${fixed} in ${path.relative(process.cwd(), potPath)}.`);
