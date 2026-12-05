<?php
/**
 * Plugin Name: Awesome FAQ Free
 * Description: Create responsive, customizable FAQ sections with ready-made templates.Perfect for boosting clarity, trust, and user experience on any page. 
 * Version: 2.5.6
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
    define(
        'AFAQ_VERSION',
        isset($_SERVER['HTTP_HOST']) && 'localhost' === $_SERVER['HTTP_HOST']
            ? time()
            : (!empty($afaq_header['Version']) ? $afaq_header['Version'] : '2.5.6')
    );

    unset($afaq_header);
    define('AFAQ_DIR_URL', plugin_dir_url(__FILE__));
    define('AFAQ_DIR_PATH', plugin_dir_path(__FILE__));

    // The entry file itself, for plugin_basename().
    define('AFAQ_FILE', __FILE__);
    define('AFAQ_PLUGIN_BASENAME', plugin_basename(__FILE__));

    if (!function_exists('faa_fs')) {
        function faa_fs()
        {
            global $faa_fs;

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

                $faa_fs = fs_lite_dynamic_init($config);
            }

            return $faa_fs;
        }

        faa_fs();
        do_action('faa_fs_loaded');
    }
    require_once AFAQ_DIR_PATH . 'includes/class_faaPlugin.php';
    new FaaPlugin();
}
