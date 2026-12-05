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
            }

            wp_set_script_translations('faa-faq-and-answers-editor-script', 'faq-and-answers', AFAQ_DIR_PATH . 'languages');
        }
    }
    new FAQBlock();
}
