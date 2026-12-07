<?php
// phpcs:disable

if (!defined('ABSPATH')) {
    exit;
}
if (!class_exists('AFAQ_Block')) {
    /**
     * Registers the Awesome FAQ block.
     */
    class AFAQ_Block
    {
        /**
         * Sample photos that earlier versions loaded from Unsplash's image CDN,
         * keyed by photo ID. They now ship in assets/images/samples; blocks saved
         * with the old URLs show the same photo, served from this plugin.
         */
        const LEGACY_SAMPLE_IMAGES = [
            'photo-1507525428034-b723cf961d3e' => 'faq-sample-1.webp',
            'photo-1501785888041-af3ef285b470' => 'faq-sample-2.webp',
            'photo-1500534623283-312aade485b7' => 'faq-sample-3.webp',
            'photo-1506744038136-46273834b3fb' => 'faq-sample-4.webp',
        ];

        /**
         * The URL of the folder the sample photos ship in.
         *
         * @return string
         */
        public static function samplesUrl()
        {
            return AFAQ_DIR_URL . 'assets/images/samples/';
        }

        /**
         * A FAQ item's image as a URL the browser can load.
         *
         * The block's default items name a bundled sample by file name only
         * ("faq-sample-1.webp"), so the same post keeps working if the plugin
         * folder moves. Anything else (a Media Library URL) is returned as is.
         *
         * @param mixed $src Image value from the block attributes.
         * @return mixed
         */
        public static function sampleImage($src)
        {
            if (!is_string($src) || '' === $src) {
                return $src;
            }

            if (preg_match('~^https://images\.unsplash\.com/(photo-[0-9a-f]+-[0-9a-f]+)$~', $src, $m) && isset(self::LEGACY_SAMPLE_IMAGES[$m[1]])) {
                return self::samplesUrl() . self::LEGACY_SAMPLE_IMAGES[$m[1]];
            }

            if (preg_match('/^faq-sample-\d+\.webp$/', $src)) {
                return self::samplesUrl() . $src;
            }

            return $src;
        }

        /**
         * Resolve the sample image of every FAQ item.
         *
         * @param array $attributes Block attributes.
         * @return array
         */
        public static function resolveSampleImages($attributes)
        {
            if (empty($attributes['faqData']) || !is_array($attributes['faqData'])) {
                return $attributes;
            }

            foreach ($attributes['faqData'] as $i => $item) {
                if (is_array($item) && isset($item['image'])) {
                    $attributes['faqData'][$i]['image'] = self::sampleImage($item['image']);
                }
            }

            return $attributes;
        }

        /**
         * Keep the block's design values from breaking out of its stylesheet.
         *
         * Styles and column (gaps) are written into a <style> element on the
         * front end. A value such as "red;} body{display:none}" would close
         * the block's own rule and style the rest of the page, so the few
         * characters that can end a CSS rule or open a tag are removed.
         *
         * Real design values never contain them: colours, sizes, rgba(),
         * linear-gradient(), url('…') and font names come through unchanged.
         * Only the copy sent to the browser is cleaned; the saved block is not
         * modified, so existing blocks open in the editor exactly as before.
         *
         * @param array $attributes Block attributes.
         * @return array
         */
        public static function sanitizeDesignValues($attributes)
        {
            if (!is_array($attributes)) {
                return $attributes;
            }

            foreach (['Styles', 'column'] as $key) {
                if (isset($attributes[$key]) && is_array($attributes[$key])) {
                    array_walk_recursive($attributes[$key], [self::class, 'cleanCssValue']);
                }
            }

            return $attributes;
        }

        /**
         * Remove the characters that can end a CSS rule or open a tag.
         *
         * @param mixed $value Passed by reference from array_walk_recursive().
         * @return void
         */
        public static function cleanCssValue(&$value)
        {
            if (is_string($value)) {
                $value = preg_replace('/[<>{};\\\\]|\/\*|\*\//', '', $value);
            }
        }

        public function __construct()
        {
            add_action('init', [$this, 'onInit']);
            add_action('after_setup_theme', [$this, 'setupThemeSupports']);
            add_action('enqueue_block_editor_assets', [$this, 'editorGoogleFonts']);
            add_filter('block_categories_all', [$this, 'registerBlockCategory'], 10, 1);
        }

        /**
         * The inserter category the Awesome FAQ block sits in.
         */
        public function registerBlockCategory($categories)
        {
            foreach ($categories as $category) {
                if (isset($category['slug']) && 'awesome-faq' === $category['slug']) {
                    return $categories;
                }
            }

            array_unshift($categories, [
                'slug' => 'awesome-faq',
                'title' => __('Awesome FAQ', 'faq-and-answers'),
                'icon' => 'feedback',
            ]);

            return $categories;
        }
        public function setupThemeSupports()
        {
            add_theme_support('align-wide');
        }
        public function onInit()
        {
            $disabled_blocks = (array) get_option('afaq_disabled_blocks', []);

            // The Awesome FAQ block — compiled to /build. It can be switched
            // off from the plugin dashboard (Blocks).
            if (!in_array('faq-and-answers', $disabled_blocks, true)) {
                register_block_type(__DIR__ . '/build');

                // The editor resolves the bundled sample photos itself (the
                // front end gets them resolved by render.php), so it needs to
                // know where they are.
                wp_add_inline_script(
                    'faa-faq-and-answers-editor-script',
                    'window.afaqBlock = ' . wp_json_encode(['samplesUrl' => self::samplesUrl()]) . ';',
                    'before'
                );

                // The front end builds the block's CSS in view.js; it loads a
                // Google Font only while an administrator has turned them on.
                // Always printed, true or false, so the name is always declared.
                wp_add_inline_script(
                    'faa-faq-and-answers-view-script',
                    sprintf('const afaqgooglefonts = %s;', wp_json_encode(AFAQ_Options::googleFonts())),
                    'before'
                );
            }

            wp_set_script_translations('faa-faq-and-answers-editor-script', 'faq-and-answers', AFAQ_DIR_PATH . 'languages');
            wp_set_script_translations('faa-faq-and-answers-view-script', 'faq-and-answers', AFAQ_DIR_PATH . 'languages');
        }

        /**
         * The Google Fonts setting, for the editor.
         *
         * The settings URL is printed for administrators only, and only while
         * the setting is off: the Typography note links to it so they can turn
         * Google Fonts on. Everyone else is told to ask an administrator.
         *
         * @return void
         */
        public function editorGoogleFonts()
        {
            if (!wp_script_is('faa-faq-and-answers-editor-script', 'registered')) {
                return;
            }

            $google_fonts = AFAQ_Options::googleFonts();

            wp_add_inline_script(
                'faa-faq-and-answers-editor-script',
                sprintf(
                    'const afaqgooglefonts = %s; const afaqgooglefontsurl = %s;',
                    wp_json_encode($google_fonts),
                    wp_json_encode(!$google_fonts && current_user_can('manage_options') ? AFAQ_Options::settingsUrl() : '')
                ),
                'before'
            );
        }
    }
    new AFAQ_Block();
}
