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

if (!function_exists('afaq_pro_is_active')) {
    /**
     * Whether the separate Awesome FAQ Pro plugin is active on this site.
     *
     * Pro contains everything this plugin does, under the same class names,
     * constants and block name. When both are active only Pro may load, or
     * the two would define the same things twice.
     *
     * Pro normally loads first (its folder name sorts before this one) and
     * then defines faa_fs(). The active plugin list is checked as well, so
     * the result does not depend on load order.
     *
     * @return bool
     */
    function afaq_pro_is_active()
    {
        if (function_exists('faa_fs')) {
            return true;
        }

        $active = (array) get_option('active_plugins', []);

        if (is_multisite()) {
            $active = array_merge($active, array_keys((array) get_site_option('active_sitewide_plugins', [])));
        }

        foreach ($active as $plugin) {
            if (is_string($plugin) && 0 === strpos($plugin, 'faq-and-answers-pro/')) {
                return true;
            }
        }

        return false;
    }
}

/*
 * When Awesome FAQ Pro is active this plugin stays out of the way: it loads
 * nothing and deactivates nothing. The FAQs, blocks and settings are the same
 * in both, so nothing is lost while Pro runs them.
 */
if (!afaq_pro_is_active()) {
    /*
     * Read from the plugin header rather than repeated as a literal here.
     */
    $afaq_header = get_file_data(__FILE__, ['Version' => 'Version'], 'plugin');

    /*
     * The plugin version, so browsers fetch new files after an update. While
     * editing stylesheets a developer can put define('AFAQ_DEV', true); in
     * wp-config.php to get a new version on every page load instead.
     */
    define(
        'AFAQ_VERSION',
        (defined('AFAQ_DEV') && AFAQ_DEV)
            ? time()
            : (!empty($afaq_header['Version']) ? $afaq_header['Version'] : '2.5.7')
    );

    unset($afaq_header);
    define('AFAQ_DIR_URL', plugin_dir_url(__FILE__));
    define('AFAQ_DIR_PATH', plugin_dir_path(__FILE__));

    // The entry file itself, for plugin_basename().
    define('AFAQ_FILE', __FILE__);
    define('AFAQ_PLUGIN_BASENAME', plugin_basename(__FILE__));

    /*
     * Hand-off to Awesome FAQ Pro.
     *
     * Pro's main file checks for a function named faa_fs() to tell whether
     * this plugin is already loaded. If it is, Pro calls set_basename() on it
     * and loads nothing of its own. That happens when Pro is activated while
     * this plugin is active, and without it Pro would define the same
     * constants and classes a second time and fail to activate.
     *
     * This is not an SDK and sends nothing anywhere. set_basename() deactivates
     * only this plugin, so Pro takes over on the next page load.
     */
    if (!class_exists('AFAQ_Pro_Handoff')) {
        class AFAQ_Pro_Handoff
        {
            /** @var AFAQ_Pro_Handoff|null */
            private static $instance = null;

            public static function instance()
            {
                if (null === self::$instance) {
                    self::$instance = new self();
                }

                return self::$instance;
            }

            /**
             * Called by Awesome FAQ Pro when it loads while this plugin is active.
             *
             * @param bool   $is_premium Unused; passed by Pro.
             * @param string $file       Pro's main plugin file.
             * @return void
             */
            public function set_basename($is_premium, $file)
            {
                if (!is_string($file) || 0 !== strpos(plugin_basename($file), 'faq-and-answers-pro/')) {
                    return;
                }

                if (!function_exists('deactivate_plugins')) {
                    require_once ABSPATH . 'wp-admin/includes/plugin.php';
                }

                deactivate_plugins(AFAQ_PLUGIN_BASENAME, true);
            }
        }
    }

    if (!function_exists('faa_fs')) {
        function faa_fs() // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedFunctionFound -- Name Awesome FAQ Pro checks for, see above.
        {
            return AFAQ_Pro_Handoff::instance();
        }
    }

    require_once AFAQ_DIR_PATH . 'includes/class_faaPlugin.php';
    new AFAQ_Plugin();
}
