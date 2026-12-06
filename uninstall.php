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
if (!is_dir(WP_PLUGIN_DIR . '/faq-and-answers-pro')) {
    foreach (['faq-and-answers-redirect', 'faq-and-answers-opt_in', 'faq-and-answers-info-check', 'faq-and-answers-marketing-allowed'] as $afaq_option) {
        delete_option($afaq_option);
    }
}
