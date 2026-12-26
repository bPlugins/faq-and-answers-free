/**
 * Removes strings from languages/<slug>.pot that no shipped file contains.
 *
 * The JavaScript strings are collected while babel reads each source file,
 * before webpack drops the code nothing uses. Controls of bpl-tools that this
 * plugin imports from the shared index but never shows would otherwise leave
 * their texts in the .pot, for translators to translate for nothing.
 *
 * Only an entry that comes from build/*.js alone is looked at, and it is kept
 * whenever its text is found in any of those files. Run it after the build and
 * after `wp i18n make-pot`: node build-tools/prune-pot.js <slug>
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'languages', `${process.argv[2]}.pot`);

// The text as the browser sees it: \u2026, \' and \n written out.
const unescape = (code) => code
	.replace(/\\u\{?([0-9a-f]{4,6})\}?/gi, (match, hex) => String.fromCodePoint(parseInt(hex, 16)))
	.replace(/\\x([0-9a-f]{2})/gi, (match, hex) => String.fromCharCode(parseInt(hex, 16)))
	.replace(/\\n/g, '\n')
	.replace(/\\t/g, '\t')
	.replace(/\\(.)/g, '$1');

const shipped = fs.readdirSync(path.join(root, 'build'))
	.filter((name) => name.endsWith('.js'))
	.map((name) => unescape(fs.readFileSync(path.join(root, 'build', name), 'utf8')))
	.join('\n');

if (!shipped) {
	throw new Error('prune-pot: build/ has no JavaScript. Run the build first.');
}

const msgid = (entry) => {
	const match = entry.match(/^msgid ((?:"(?:[^"\\]|\\.)*"\s*)+)/m);

	return match ? unescape([...match[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((part) => part[1]).join('')) : '';
};

const pot = fs.readFileSync(file, 'utf8');
const eol = pot.includes('\r\n') ? '\r\n' : '\n';
const [header, ...entries] = pot.replace(/\r\n/g, '\n').trimEnd().split(/\n{2,}/);

const kept = entries.filter((entry) => {
	const references = [...entry.matchAll(/^#: (.+)$/gm)].flatMap((line) => line[1].split(/\s+/));
	const onlyBuild = references.length > 0 && references.every((reference) => /^build\/[^/]+\.js(?::\d+)?$/.test(reference));

	return !onlyBuild || shipped.includes(msgid(entry));
});

fs.writeFileSync(file, `${[header, ...kept].join('\n\n')}\n`.replace(/\n/g, eol));

// eslint-disable-next-line no-console
console.log(`prune-pot: ${entries.length - kept.length} unused strings removed, ${kept.length} kept.`);
