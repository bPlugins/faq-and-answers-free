<?php
// CLI only. Demo content for the WordPress.org screenshots, every item tagged _afaq_shot_seed.
//   php seed.php <wp-root> add     create pages + FAQ posts, write pages.json
//   php seed.php <wp-root> remove  delete everything tagged, and the auto-drafts the editor made
//   php seed.php <wp-root> status
if (PHP_SAPI !== 'cli') { http_response_code(403); exit; }
$_SERVER['HTTP_HOST'] = 'wordpressdev.local';
define('WP_USE_THEMES', false);
require $argv[1] . '/wp-load.php';
wp_set_current_user(1);
$mode = $argv[2] ?? 'status';
$tag = '_afaq_shot_seed';

function afaq_shot_tagged($tag) {
	return get_posts(['post_type' => ['page', 'faq_cpt'], 'post_status' => 'any', 'numberposts' => -1, 'meta_key' => $tag, 'fields' => 'ids']);
}

if ('remove' === $mode) {
	foreach (afaq_shot_tagged($tag) as $id) { wp_delete_post($id, true); echo "deleted $id\n"; }
	// Auto-drafts the block editor created while capturing.
	$drafts = get_posts(['post_type' => ['page', 'faq_cpt', 'post'], 'post_status' => 'auto-draft', 'numberposts' => -1, 'fields' => 'ids', 'date_query' => [['after' => '2 hours ago']]]);
	foreach ($drafts as $id) { wp_delete_post($id, true); echo "deleted auto-draft $id\n"; }
	@unlink(__DIR__ . '/pages.json');
	exit;
}
if ('status' === $mode) { echo 'tagged: ' . implode(',', afaq_shot_tagged($tag)) . "\n"; exit; }
if ('add' !== $mode) { exit("unknown mode\n"); }
if (afaq_shot_tagged($tag)) { exit("already seeded; run remove first\n"); }

$block = function (array $attrs) { return '<!-- wp:faa/faq-and-answers ' . wp_json_encode($attrs) . ' /-->'; };
$two   = ['desktop' => 2, 'tablet' => 2, 'mobile' => 1, 'gapX' => '24px', 'gapY' => '18px'];

$themes = [
	'default'       => ['Default', ['theme' => 'default']],
	'themeThirteen' => ['Theme One', ['theme' => 'themeThirteen']],
	'themeNine'     => ['Theme Two', ['theme' => 'themeNine']],
	'themeOne'      => ['Theme Three', ['theme' => 'themeOne']],
	'themeFour'     => ['Theme Four', ['theme' => 'themeFour']],
	'themeTwo'      => ['Multi-Column Theme', ['theme' => 'themeTwo', 'column' => $two]],
	'themeThree'    => ['Vertical Tabs Theme', ['theme' => 'themeThree']],
];
$pages = [];
foreach ($themes as $key => [$label, $attrs]) {
	$id = wp_insert_post(['post_type' => 'page', 'post_status' => 'private', 'post_title' => 'FAQ screenshot – ' . $label, 'post_content' => $block($attrs)]);
	update_post_meta($id, $tag, 1);
	$pages[$key] = ['id' => $id, 'label' => $label, 'url' => get_permalink($id), 'edit' => admin_url("post.php?post=$id&action=edit")];
}

// FAQ posts for the list screen (shortcode column).
foreach (['Shipping & Returns', 'Billing & Payments', 'Product Support', 'Getting Started'] as $i => $title) {
	$id = wp_insert_post(['post_type' => 'faq_cpt', 'post_status' => 'publish', 'post_title' => $title, 'post_content' => $block(['theme' => array_keys($themes)[$i]])]);
	update_post_meta($id, $tag, 1);
	$pages['faq'][] = ['id' => $id, 'title' => $title, 'edit' => admin_url("post.php?post=$id&action=edit")];
}
file_put_contents(__DIR__ . '/pages.json', wp_json_encode($pages, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
echo "seeded\n";
