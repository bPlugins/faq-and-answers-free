<?php
if (!defined('ABSPATH')) {
    exit;
}
if (!class_exists('FaaAdmin')) {
    class FaaAdmin {
        public function __construct() {
            add_action('init', [$this, 'afaq_create_post_type']);
            add_action('admin_menu', [$this, 'faa_sub_Menu']);
            // Late, so it lands under every other item this plugin registers.
            add_action('admin_menu', [$this, 'faa_upgrade_menu'], 999);
            add_action('admin_menu', [$this, 'faa_add_new_menu_icon'], 999);
            add_action('admin_head', [$this, 'faa_upgrade_menu_style']);
            add_action('admin_head', [$this, 'faa_menu_icon_style']);

            if (defined('AFAQ_FILE')) {
                add_filter('plugin_action_links_' . plugin_basename(AFAQ_FILE), [$this, 'faa_plugin_action_links']);
            }
            add_filter('manage_faq_cpt_posts_columns', [$this, 'sc_setCustomColumn_edit']);
            add_action('manage_faq_cpt_posts_custom_column', [$this, 'sc_manageCustomColumn'], 10, 2);
            add_filter('allowed_block_types_all', [$this, 'afaq_allowed_block_types'], 10, 2);
        }

        /**
         * The blocks offered inside the FAQ CPT editor.
         *
         * The Awesome FAQ block plus the common core blocks, so an FAQ can be
         * given headings, text, images, video, columns and groups around it.
         * The [faq id=…] shortcode renders every block in the post, so all of
         * these show up wherever the shortcode is placed.
         *
         * The list is the same for everybody. Other plugins can add their own
         * blocks through the `afaq_cpt_allowed_blocks` filter.
         */
        public function afaq_allowed_block_types($allowed_blocks, $editor_context)
        {
            if (empty($editor_context->post) || 'faq_cpt' !== $editor_context->post->post_type) {
                return $allowed_blocks;
            }

            $blocks = [
                'faa/faq-and-answers',
            ];

            $blocks = array_merge($blocks, [
                'core/paragraph',
                'core/heading',
                'core/list',
                'core/list-item',
                'core/image',
                'core/gallery',
                'core/video',
                'core/embed',
                'core/audio',
                'core/file',
                'core/table',
                'core/quote',
                'core/code',
                'core/buttons',
                'core/button',
                'core/columns',
                'core/column',
                'core/group',
                'core/separator',
                'core/spacer',
                'core/html',
                'core/shortcode',
            ]);

            /**
             * Filters the blocks allowed in the FAQ CPT editor.
             *
             * @param string[] $blocks         Block names.
             * @param object   $editor_context The current block editor context.
             */
            $blocks = apply_filters('afaq_cpt_allowed_blocks', $blocks, $editor_context);

            return is_array($blocks) ? array_values(array_unique($blocks)) : $allowed_blocks;
        }

        public function afaq_create_post_type(){
            register_post_type('faq_cpt', [
                'label' => 'Awesome FAQ',
                'description' => 'this is FAQ and seo friendly card',
                'labels' => [
                    'name' => __('Awesome FAQ', 'faq-and-answers'),
                    'singular_name' => __('FAQ', 'faq-and-answers'),
                    'add_new' => __('Add New ', 'faq-and-answers'),
                    'add_new_item' => __('Add New FAQ', 'faq-and-answers'),
                    'edit_item' => __('Edit FAQ', 'faq-and-answers'),
                    'new_item' => __('New FAQ', 'faq-and-answers'),
                    'view_item' => __('View FAQ', 'faq-and-answers'),
                    'search_items' => __('Search FAQ', 'faq-and-answers'),
                    'not_found' => __('Sorry, we couldn\'t find the ShortCode you are looking for.', 'faq-and-answers')
                ],
                'public' => true,
                "publicly_queryable" => false,
                'show_ui' => true,
                'show_in_menu' => true,
                'show_in_rest' => true,
                'menu_position' => 20,
                'menu_icon' => 'dashicons-feedback',
                'supports' => array('title', 'editor', 'revisions'),
                // A new FAQ starts with the FAQ block already in place. Not
                // locked: other blocks can be added around it, moved or removed,
                // and the [faq id=…] shortcode renders all of them.
                'template' => [['faa/faq-and-answers']],

            ]);
        }

        public function faa_sub_Menu() {
            add_submenu_page(
                'edit.php?post_type=faq_cpt',
                __('Demo & Help', 'faq-and-answers'),
                // Tinted so it stands out from the plain items above it — this is
                // where somebody goes when they are stuck, and a row of identical
                // grey links is no help at that moment.
                '<span style="color:#e07c24;font-weight:600">' . esc_html__('Demo & Help', 'faq-and-answers') . '</span>',
                'manage_options',
                'faq_Dashboard',
                [$this, 'faq_Dashboard_page']
            );
        }

        public function faa_upgrade_menu() {
            global $submenu;

            $parent = 'edit.php?post_type=faq_cpt';

            if (!isset($submenu[$parent])) {
                return;
            }

            $submenu[$parent][] = [
                '<span class="afaq-upgrade-btn">&#10148; ' . esc_html__('Upgrade to Pro', 'faq-and-answers') . '</span>',
                'manage_options',
                admin_url('edit.php?post_type=faq_cpt&page=faq_Dashboard#/pricing'),
            ];
        }

        /**
         * Styles for the Upgrade button in the submenu.
         * The selector outranks WordPress's own without !important.
         */
        public function faa_upgrade_menu_style() {
            ?>
            <style>
                #adminmenu .wp-submenu a[href*="#/pricing"] {
                    padding: 0;
                }

                #adminmenu .wp-submenu a[href*="#/pricing"] .afaq-upgrade-btn {
                    display: block;
                    /* Even on every side — the button is its own block, so the
                       spacing above and below it has to match. */
                    margin: 7px 10px;
                    padding: 7px 10px;
                    border-radius: 3px;
                    background: #0f5fdb;
                    color: #fff;
                    font-weight: 600;
                    line-height: 1.4;
                    text-align: center;
                }

                #adminmenu .wp-submenu a[href*="#/pricing"]:hover .afaq-upgrade-btn,
                #adminmenu .wp-submenu a[href*="#/pricing"]:focus .afaq-upgrade-btn {
                    background: #0c4cae;
                    color: #fff;
                }
            </style>
            <?php
        }
        /**
         * A small icon in front of the "Add New FAQ" item in the submenu.
         *
         * Written onto the $submenu global rather than into the post type's
         * add_new label: that label is also what the button at the top of the
         * FAQ list is drawn from, and markup put there would show up as an
         * icon inside the button too.
         *
         * Matched on the item's own slug rather than on index 10, which is
         * where WordPress happens to put "Add New" today.
         */
        public function faa_add_new_menu_icon() {
            global $submenu;

            $parent = 'edit.php?post_type=faq_cpt';

            if (empty($submenu[$parent])) {
                return;
            }

            foreach ($submenu[$parent] as $index => $item) {
                if (!isset($item[0], $item[2]) || 'post-new.php?post_type=faq_cpt' !== $item[2]) {
                    continue;
                }

                // admin_menu can run more than once in some setups, and a
                // second pass would put a second glyph in front of the first.
                if (false !== strpos($item[0], 'afaq-menu-icon')) {
                    break;
                }

                // Decorative, so hidden from screen readers — the item already
                // reads as "Add New FAQ" without it.
                $submenu[$parent][$index][0] = '<span class="afaq-menu-icon" aria-hidden="true">&#8627;</span>' . $item[0];

                break;
            }
        }

        /**
         * Spacing for the arrow above.
         *
         * A plain character rather than a dashicon, so it inherits the menu's
         * own size and colour and needs nothing but a gap after it.
         */
        public function faa_menu_icon_style() {
            ?>
            <style>
                #adminmenu .wp-submenu .afaq-menu-icon {
                    display: inline-block;
                    margin-right: 6px;
                    opacity: .85;
                }
            </style>
            <?php
        }

        /**
         * "Go Pro!" and "Dashboard!" on the Plugins screen.
         *
         * Appended rather than unshifted, so Deactivate stays where WordPress
         * puts it and the two additions read as extras rather than displacing
         * the action people came to that row for.
         *
         * @param array $links Existing row action links.
         * @return array
         */
        public function faa_plugin_action_links($links) {
            if (!is_array($links)) {
                $links = [];
            }

            $dashboard = admin_url('edit.php?post_type=faq_cpt&page=faq_Dashboard');

            $links['afaq_pro'] = sprintf(
                '<a href="%1$s" style="color:#d54e21;font-weight:600;">%2$s</a>',
                esc_url($dashboard . '#/pricing'),
                esc_html__('Go Pro!', 'faq-and-answers')
            );

            $links['afaq_dashboard'] = sprintf(
                '<a href="%1$s" style="color:#d54e21;font-weight:600;">%2$s</a>',
                esc_url($dashboard),
                esc_html__('Dashboard!', 'faq-and-answers')
            );

            return $links;
        }

        public function faq_Dashboard_page() {
            ?>
            <div id='vgbDashboard' data-info='<?php echo esc_attr(wp_json_encode([
                'version' => AFAQ_VERSION,
                'adminUrl' => admin_url(),
                'nonce' => wp_create_nonce('afaq_admin_nonce'),
                'action' => 'afaq_get_blocks',
            ])); ?>'></div>
            <?php
        }
        public function sc_setCustomColumn_edit($column) {
            unset($column['date']);
            $column['shortcode'] = 'ShortCode';
            $column['date'] = 'Date';
            return $column;
        }
        public function sc_manageCustomColumn($column_name, $post_id) {
            if ($column_name == 'shortcode') {
                echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr($post_id) . '">
						<input value="[faq id=' . esc_attr($post_id) . ']" onclick="copyBPlAdminShortcode(\'' . esc_attr($post_id) . '\')" readonly>
						<span class="tooltip">Copy To Clipboard</span>
					  </div>';
            }
        }
    }
    new FaaAdmin();
}