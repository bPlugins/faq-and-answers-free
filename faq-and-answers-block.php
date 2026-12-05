<?php
// phpcs:disable

if (!defined('ABSPATH')) {
    exit;
}
if (!class_exists('FAQBlock')) {
    /**
     * Registers the Awesome FAQ block.
     */
    class FAQBlock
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

        public function __construct()
        {
            add_action('init', [$this, 'onInit']);
            add_action('after_setup_theme', [$this, 'setupThemeSupports']);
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
            }

            wp_set_script_translations('faa-faq-and-answers-editor-script', 'faq-and-answers', AFAQ_DIR_PATH . 'languages');
        }
    }
    new FAQBlock();
}
