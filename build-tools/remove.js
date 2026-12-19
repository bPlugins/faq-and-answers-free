/**
 * Deletes the files and folders given on the command line, like `rm -rf`,
 * but on every system: npm runs scripts through cmd.exe on Windows, where
 * `rm` does not exist and `npm run i18n` / `npm run bundle` stopped there.
 *
 * Only paths inside the plugin folder are removed; a missing path is fine.
 *
 *   node build-tools/remove.js languages/faq-and-answers-js.pot node_modules/.cache/babel-loader
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

for (const arg of process.argv.slice(2)) {
	const target = path.resolve(root, arg);

	if (target === root || !target.startsWith(root + path.sep)) {
		console.error(`remove.js: skipped ${arg} (outside the plugin folder)`);
		continue;
	}

	fs.rmSync(target, { recursive: true, force: true });
}
