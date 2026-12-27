# Awesome FAQ (faq-and-answers)

Source code of the free WordPress plugin **Awesome FAQ**: FAQ sections for the
block editor and a `[faq id="…"]` shortcode.

- WordPress.org: https://wordpress.org/plugins/faq-and-answers/
- Support: https://wordpress.org/support/plugin/faq-and-answers/

## Which code is which release

Every release from 2.5.10 on has a git tag with its version number, without a
"v": tag `2.5.10` is the source of version 2.5.10 on WordPress.org. The default
branch can be ahead of the latest release; for the code of a released version,
check out its tag.

## Build

The plugin imports shared components from
[bpl-tools](https://github.com/bPlugins/bpl-tools), which must sit next to it.
The tag of bpl-tools that a release was built with is in `.bpl-tools-ref` and
in the Source Code section of `readme.txt`.

```
wp-content/plugins/faq-and-answers   <- this repository, at a release tag
wp-content/plugins/bpl-tools         <- bpl-tools, at the tag in .bpl-tools-ref
```

Then, in this folder:

```
npm ci
npm run build        # compiled files in build/
npm run i18n         # languages/faq-and-answers.pot (needs WP-CLI)
npm run plugin-zip   # faq-and-answers.zip, only the files that ship (see SHIPPED in build-tools/make-zip.js)
```

## Folders

- `src/` – block, editor, dashboard and Template Library source (JavaScript, SCSS)
- `build/` – compiled output that ships with the plugin
- `includes/` – PHP classes
- `assets/` – images that ship with the plugin
- `build-tools/` – build helpers (webpack plugins, release zip)

## License

GPLv3 or later. See `readme.txt` for the credits of bundled libraries and icon sets.
