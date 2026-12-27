/**
 * Leaves the icons this plugin never shows out of the build: crown, key and
 * padlock.
 *
 * The icon files of the shared bpl-tools library also serve its premium
 * plugins. webpack cannot drop an unused icon by itself, because each one is
 * a function call to it, so the drawings ended up in build/*.js although no
 * page of this plugin shows them.
 *
 * Only the drawing goes: the name is still exported, as null, so a shared
 * component that imports it still builds and simply shows no icon. Nothing in
 * bpl-tools is edited.
 */
const ICONS = ['crownIcon', 'keyIcon', 'lockIcon', 'upgradeProIcon'];

const UNUSED = new RegExp(`(export const (?:${ICONS.join('|')}) = )<svg[\\s\\S]*?</svg>`, 'g');

module.exports = function dropUnusedIconsLoader(source) {
	return source.replace(UNUSED, '$1null');
};
