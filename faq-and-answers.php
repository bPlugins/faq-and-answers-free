<?php
/**
 * Plugin Name: Awesome FAQ – answer questions before customers ask
 * Description: Create responsive, customizable FAQ sections with ready-made templates.Perfect for boosting clarity, trust, and user experience on any page. 
 * Version: 2.5.7
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com 
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: faq-and-answers
 */  
  
if (!defined('ABSPATH')) {
    exit;
}
if (function_exists('faa_fs')) {
    faa_fs()->set_basename(true, __FILE__);
} else {
    /*
     * Read from the plugin header rather than repeated as a literal here.
     */
    $afaq_header = get_file_data(__FILE__, ['Version' => 'Version'], 'plugin');

    // On a local install the timestamp busts the cache on every reload, which
    // is what makes editing a stylesheet bearable.
    $afaq_host = isset($_SERVER['HTTP_HOST']) ? sanitize_text_field(wp_unslash($_SERVER['HTTP_HOST'])) : '';

    define(
        'AFAQ_VERSION',
        'localhost' === $afaq_host
            ? time()
            : (!empty($afaq_header['Version']) ? $afaq_header['Version'] : '2.5.7')
    );

    unset($afaq_header, $afaq_host);
    define('AFAQ_DIR_URL', plugin_dir_url(__FILE__));
    define('AFAQ_DIR_PATH', plugin_dir_path(__FILE__));

    // The entry file itself, for plugin_basename().
    define('AFAQ_FILE', __FILE__);
    define('AFAQ_PLUGIN_BASENAME', plugin_basename(__FILE__));

    /*
     * faa_fs, $faa_fs and faa_fs_loaded are the Freemius SDK names shared with
     * the separate Awesome FAQ Pro plugin, which defines the same function.
     * The check at the top of this file relies on that shared name to step
     * aside when Pro is active, so it cannot be renamed without loading both
     * plugins at once (and redeclaring their classes) on existing sites.
     */
    if (!function_exists('faa_fs')) {
        function faa_fs() // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedFunctionFound -- Freemius name shared with the Pro plugin, see above.
        {
            global $faa_fs; // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- Freemius global shared with the Pro plugin.

            if (!isset($faa_fs)) {
                require_once AFAQ_DIR_PATH . 'vendor/freemius-lite/start.php';

                $config = array(
                    'id' => '21319',
                    'slug' => 'faq-and-answers',
                    'type' => 'plugin',
                    'public_key' => 'pk_2d82b77e5ff183b2a656c04d19840',
                    'has_addons' => false,
                    'has_paid_plans' => true,
                    'menu' => array(
                        'slug' => 'edit.php?post_type=faq_cpt',
                        'first-path' => 'edit.php?post_type=faq_cpt&page=faq_Dashboard',
                        'support' => false
                    ),
                );

                $faa_fs = fs_lite_dynamic_init($config); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- Freemius global shared with the Pro plugin.
            }

            return $faa_fs;
        }

        faa_fs();
        do_action('faa_fs_loaded'); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Freemius hook shared with the Pro plugin.
    }
    require_once AFAQ_DIR_PATH . 'includes/class_faaPlugin.php';
    new AFAQ_Plugin();
}
