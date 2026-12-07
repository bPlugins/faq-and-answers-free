<?php
/**
 * Runs when Awesome FAQ is deleted from the Plugins screen.
 *
 * @package Awesome_FAQ
 */

if (!defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}

/*
 * The opt-in SDK's leftovers for this plugin only. They are kept while
 * Awesome FAQ Pro is installed, because Pro can still use the same names.
 * The shared fs_lite_accounts and fs_lite_unique_id options belong to every
 * plugin that uses the SDK and are never touched.
 */
if (!is_dir(dirname(__DIR__) . '/faq-and-answers-pro')) {
    foreach (['faq-and-answers-redirect', 'faq-and-answers-opt_in', 'faq-and-answers-info-check', 'faq-and-answers-marketing-allowed'] as $afaq_option) {
        delete_option($afaq_option);
    }

    /*
     * The FAQs and the plugin's settings, only when an administrator turned
     * on "Delete plugin data on uninstall" (Awesome FAQ > Demo & Help >
     * Settings). Without it everything is kept, so reinstalling the plugin
     * brings the FAQs back.
     */
    $afaq_options = (array) get_option('afaq_options', []);

    if (!empty($afaq_options['delete_data'])) {
        $afaq_faq_ids = get_posts([
            'post_type' => 'faq_cpt',
            'post_status' => ['publish', 'draft', 'pending', 'private', 'future', 'trash', 'auto-draft'],
            'numberposts' => -1,
            'fields' => 'ids',
        ]);

        foreach ($afaq_faq_ids as $afaq_faq_id) {
            wp_delete_post($afaq_faq_id, true);
        }

        foreach (['afaq_options', 'afaq_disabled_blocks', 'afaqFavoritesTemplates', 'afaq_remote_templates'] as $afaq_option) {
            delete_option($afaq_option);
        }

        // Cached Template Library answers (transients named afaq_tpl_<md5>).
        global $wpdb;
        $wpdb->query( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one-off cleanup on uninstall.
            $wpdb->prepare(
                "DELETE FROM {$wpdb->options} WHERE option_name LIKE %s OR option_name LIKE %s",
                $wpdb->esc_like('_transient_afaq_tpl_') . '%',
                $wpdb->esc_like('_transient_timeout_afaq_tpl_') . '%'
            )
        );
    }
}
