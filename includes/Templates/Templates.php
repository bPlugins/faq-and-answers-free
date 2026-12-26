<?php
/**
 * Template library — the endpoints behind the editor's Template Library button.
 *
 * Two sources, one contract. The templates that ship with the plugin are
 * answered from PHP (see BuiltIn), and anything published for this plugin on
 * the template server is appended after them. The library UI reads both through
 * the same shape and does not need to know which is which — so the built-ins
 * work offline and on day one, and remote templates arrive without a release.
 *
 * @package Awesome_FAQ
 */

namespace AFAQ\Templates;

if (!defined('ABSPATH')) {
	exit;
}

require_once AFAQ_DIR_PATH . 'includes/Templates/Image.php';
require_once AFAQ_DIR_PATH . 'includes/Templates/BuiltIn.php';

class Templates {

	/** The slug this plugin's templates are published under on the server. */
	const REMOTE_PLUGIN = 'faq-and-answers';

	/** Where the shared template server lives. */
	const REMOTE_ROOT = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1';

	/** Hosts the Preview link of an online template may open. */
	const PREVIEW_HOSTS = ['demo.bplugins.com', 'templates.bplugins.com'];

	/** Nonce action shared by every endpoint here. */
	const NONCE = 'afaq_template';

	/** Per-user option (user meta, per site) holding a user's favourite templates. */
	const FAVORITES_USER_OPTION = 'afaq_template_favorites';

	/** The site-wide option favourites were kept in up to 2.5.6; read once per user. */
	const LEGACY_FAVORITES_OPTION = 'afaqFavoritesTemplates';

	/** How long a remote answer is reused before it is asked for again. */
	const CACHE_TTL = 6 * HOUR_IN_SECONDS;

	/**
	 * Page sizes the Template Library asks for: 9 cards a page, and 100 when
	 * the Favorites tab loads. Any other size is answered with the first.
	 */
	const PER_PAGE_SIZES = [9, 100];

	/** Most favourites kept per template type (patterns, pages). */
	const MAX_FAVORITES = 500;

	/** Longest search term passed on to the template server. */
	const MAX_SEARCH_LENGTH = 100;

	/**
	 * Whether an administrator has connected the Template Library.
	 *
	 * Stored as `template_consent` in the plugin's options array (see
	 * AFAQ_Options). Off by default: the library then shows only the templates
	 * that ship with the plugin, and nothing is requested from the template
	 * server, by the browser or by this site, until an administrator clicks
	 * "Connect online templates" and confirms with Connect.
	 *
	 * @return bool
	 */
	public static function has_consent() {
		return \AFAQ_Options::get('template_consent');
	}

	public function __construct() {
		add_action('enqueue_block_editor_assets', [$this, 'enqueue']);
		add_action('wp_ajax_afaq_template_consent', [$this, 'template_consent']);
		add_action('wp_ajax_afaq_templates_main', [$this, 'templates_main']);
		add_action('wp_ajax_afaq_templates', [$this, 'templates']);
		add_action('wp_ajax_afaq_template_import', [$this, 'template_import']);
		add_action('wp_ajax_afaq_template_counts', [$this, 'template_counts']);
		add_action('wp_ajax_afaq_template_favorites', [$this, 'template_favorites']);
	}

	/**
	 * The Template Library button, in the editor.
	 *
	 * The bundle only exists once bpl-tools ships the shared TemplateLibrary
	 * component — webpack.config.js leaves the entry out until then — so this
	 * checks for the built file rather than assuming it. The endpoints above
	 * work either way, which is what lets the front of it be added later.
	 *
	 * @return void
	 */
	public function enqueue() {
		if (!current_user_can('edit_posts')) {
			return;
		}

		$asset_path = AFAQ_DIR_PATH . 'build/template-library.asset.php';

		if (!file_exists($asset_path)) {
			return;
		}

		// Always an array with dependencies and version, also while a build is
		// rewriting the file (see AFAQ_Plugin::asset()).
		$asset = \AFAQ_Plugin::asset('template-library');

		wp_enqueue_script(
			'afaq-template-library',
			AFAQ_DIR_URL . 'build/template-library.js',
			// wp-util is added by hand: the library talks to these endpoints
			// through wp.ajax, and @wordpress/scripts only detects @wordpress/*
			// imports when it writes the dependency list. Without it the shared
			// component logs "Please use wp-util as a dependency" and stops.
			array_merge($asset['dependencies'], ['wp-util']),
			$asset['version'],
			true
		);

		if (file_exists(AFAQ_DIR_PATH . 'build/template-library.css')) {
			wp_enqueue_style(
				'afaq-template-library',
				AFAQ_DIR_URL . 'build/template-library.css',
				[],
				$asset['version']
			);
		}

		// One object on `window` rather than a top-level `const`: a property
		// assignment cannot collide with another script's declaration.
		wp_add_inline_script(
			'afaq-template-library',
			'window.afaqTemplateLibrary = ' . wp_json_encode(
				[
					'nonce'   => wp_create_nonce(self::NONCE),
					'consent' => [
						'granted'  => self::has_consent(),
						'canGrant' => current_user_can('manage_options'),
					],
				]
			) . ';',
			'before'
		);

		wp_set_script_translations('afaq-template-library', 'faq-and-answers', AFAQ_DIR_PATH . 'languages');
	}

	/**
	 * Nonce and capability, checked the same way by every endpoint, before
	 * anything else is read or answered.
	 *
	 * Ends the request itself when either fails, so a caller that returns from
	 * this has already passed both.
	 *
	 * The connection (has_consent()) is not checked here: the templates that
	 * ship with the plugin are local and always available. Only the parts that
	 * reach another server wait for it: remote() and the image download in
	 * template_import().
	 *
	 * @return void
	 */
	private function guard() {
		$nonce = sanitize_text_field(wp_unslash($_POST['_wpnonce'] ?? ''));

		if (!wp_verify_nonce($nonce, self::NONCE)) {
			wp_send_json_error(__('Invalid request.', 'faq-and-answers'));
		}

		if (!current_user_can('edit_posts')) {
			wp_send_json_error(__('Insufficient Permissions', 'faq-and-answers'));
		}
	}

	/**
	 * @return string patterns|pages
	 */
	private function requested_type() {
		$type = sanitize_key(wp_unslash($_POST['type'] ?? 'patterns')); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first in every caller.

		return 'pages' === $type ? 'pages' : 'patterns';
	}

	/**
	 * A GET against the template server, cached.
	 *
	 * The answer changes rarely and the editor asks for it on every open, so
	 * without this the library would wait on a round trip each time — and every
	 * failure would be paid for again immediately.
	 *
	 * @param string $path  Path under REMOTE_ROOT.
	 * @param array  $query Query arguments.
	 * @return object|array|null Decoded body, or null when the server could not be reached.
	 */
	private function remote($path, array $query = []) {
		// No consent, no request: callers treat null as "server unavailable"
		// and answer with the bundled templates alone.
		if (!self::has_consent()) {
			return null;
		}

		// add_query_arg() does not encode values: without this a search for
		// "terms & conditions" ended at the & and "c#" at the #.
		$url = add_query_arg(array_map('rawurlencode', $query), self::REMOTE_ROOT . '/' . ltrim($path, '/'));
		// v2: answers cached before 2.5.11 were stored as they came, so they are
		// not read again. uninstall.php removes every afaq_tpl_ transient.
		$key = 'afaq_tpl_v2_' . md5($url);

		// A keyword search is never cached: every different word would leave
		// one more transient behind. Everything else that reaches here has
		// fixed or allow-listed arguments (see templates()), so the number of
		// afaq_tpl_ keys stays small.
		$cache = empty($query['keywords']);

		$cached = $cache ? get_transient($key) : false;

		if (false !== $cached) {
			return $this->without_pro($cached);
		}

		// WordPress puts the site URL in its default User-Agent; this one
		// names only the plugin and its version. wp_safe_remote_get() like the
		// image download: the host is a constant, but this way a filtered or
		// redirected URL still cannot reach a local or private address.
		$response = wp_safe_remote_get(
			$url,
			[
				'timeout'    => 12,
				'user-agent' => 'AwesomeFAQ/' . AFAQ_VERSION,
			]
		);

		if (is_wp_error($response) || 200 !== (int) wp_remote_retrieve_response_code($response)) {
			// Remembered briefly so a server that is down is not asked again on
			// every keystroke, but not so long that a fix goes unnoticed.
			if ($cache) {
				set_transient($key, null, MINUTE_IN_SECONDS * 5);
			}

			return null;
		}

		// Cleaned before it is stored or returned.
		$body = self::sanitize_remote_body(json_decode(wp_remote_retrieve_body($response)));

		if ($cache) {
			set_transient($key, $body, self::CACHE_TTL);
		}

		return $this->without_pro($body);
	}

	/**
	 * Clean an answer of the template server.
	 *
	 * Only what the library uses is kept: the category lists of the sidebar
	 * and the templates. Anything else in the answer is dropped.
	 *
	 * @param mixed $body Decoded response body.
	 * @return object|null Null when the answer is not a JSON object.
	 */
	private static function sanitize_remote_body($body) {
		if (!is_object($body)) {
			return null;
		}

		$clean = new \stdClass();

		foreach (['patterns-category', 'pages-category'] as $taxonomy) {
			if (!isset($body->{$taxonomy}) || !is_array($body->{$taxonomy})) {
				continue;
			}

			$clean->{$taxonomy} = [];

			foreach ($body->{$taxonomy} as $term) {
				if (!is_object($term) || !isset($term->name) || !is_string($term->name)) {
					continue;
				}

				$clean->{$taxonomy}[] = (object) [
					'name'  => sanitize_text_field($term->name),
					'label' => sanitize_text_field($term->label ?? $term->name),
					'count' => absint(is_scalar($term->count ?? 0) ? $term->count ?? 0 : 0),
				];
			}
		}

		if (isset($body->patterns) && is_array($body->patterns)) {
			$clean->patterns = array_map([self::class, 'sanitize_remote_pattern'], array_values(array_filter($body->patterns, 'is_object')));
			// How many the server sent, before without_pro(): a full page means
			// there may be another one (see templates()).
			$clean->received = count($body->patterns);
		}

		return $clean;
	}

	/**
	 * Clean one template of the template server. A request can ask for some
	 * fields only, so a field that is not there is not added.
	 *
	 * @param object $pattern Template as the server sent it.
	 * @return object
	 */
	private static function sanitize_remote_pattern($pattern) {
		$clean = new \stdClass();

		if (isset($pattern->ID) && is_scalar($pattern->ID)) {
			$clean->ID = absint($pattern->ID);
		}

		if (isset($pattern->title)) {
			$clean->title = sanitize_text_field($pattern->title);
		}

		foreach (['category', 'keywords'] as $field) {
			if (isset($pattern->{$field}) && is_array($pattern->{$field})) {
				$clean->{$field} = array_values(array_filter(array_map('sanitize_text_field', $pattern->{$field}), 'strlen'));
			}
		}

		foreach (['thumbnail' => Image::ALLOWED_HOSTS, 'preview_url' => self::PREVIEW_HOSTS] as $field => $hosts) {
			if (isset($pattern->{$field})) {
				$clean->{$field} = self::allowed_url($pattern->{$field}, $hosts);
			}
		}

		if (isset($pattern->original_content)) {
			$clean->original_content = self::sanitize_template_content($pattern->original_content);
		}

		return $clean;
	}

	/**
	 * Drop the server's pro templates from a response.
	 *
	 * The template server also lists templates made for the premium version.
	 * This plugin cannot use them, so it never shows them: every template in
	 * the library here can be imported.
	 *
	 * @param mixed $body Decoded response body.
	 * @return mixed The same body, without pro templates.
	 */
	private function without_pro($body) {
		if (!is_object($body) || !isset($body->patterns) || !is_array($body->patterns)) {
			return $body;
		}

		$body = clone $body;

		$body->patterns = array_values(
			array_filter(
				$body->patterns,
				static function ($pattern) {
					$categories = isset($pattern->category) && is_array($pattern->category) ? $pattern->category : [];

					return !in_array('pro', $categories, true);
				}
			)
		);

		return $body;
	}

	/**
	 * The category slugs of a template, without the server's plan tags.
	 *
	 * The template server tags each template "free" or "pro" as well as with
	 * its real categories. Those tags are not categories a visitor can browse,
	 * and after without_pro() every template here is usable anyway, so they
	 * are left out of the sidebar and its counts.
	 *
	 * @param array $slugs Category slugs as the server sent them.
	 * @return array
	 */
	private function content_categories(array $slugs) {
		return array_values(array_diff($slugs, ['free', 'pro']));
	}

	/* --------------------------------------------------------- endpoints */

	/**
	 * Connect (allow=1) or disconnect (allow=0) the Template Library.
	 *
	 * Sent by the library's Connect screen and its Disconnect link.
	 * Administrators only: it decides whether this site talks to the template
	 * server at all.
	 *
	 * @return void
	 */
	public function template_consent() {
		check_ajax_referer(self::NONCE, '_wpnonce');

		if (!current_user_can('manage_options')) {
			wp_send_json_error(__('Insufficient Permissions', 'faq-and-answers'));
		}

		$allow = '1' === sanitize_text_field(wp_unslash($_POST['allow'] ?? '')); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- check_ajax_referer() above.

		\AFAQ_Options::set('template_consent', $allow);

		wp_send_json_success(['granted' => self::has_consent()]);
	}

	/**
	 * The category list for the sidebar.
	 *
	 * @return void
	 */
	public function templates_main() {
		$this->guard();

		$type        = $this->requested_type();
		$taxonomy    = 'patterns' === $type ? 'patterns-category' : 'pages-category';
		$categories  = 'patterns' === $type ? BuiltIn::categories() : [];
		$known_slugs = wp_list_pluck($categories, 'name');

		$body = $this->remote("taxonomy/taxonomies/plugin,type,{$taxonomy}");

		if ($body && isset($body->{$taxonomy}) && is_array($body->{$taxonomy})) {
			$remote_slugs = $this->remote_category_slugs($type);

			foreach ($body->{$taxonomy} as $category) {
				// Only categories that actually hold a template for this plugin,
				// and never a second copy of one the built-ins already offer.
				if (!isset($category->name) || !$this->content_categories([$category->name]) || in_array($category->name, $known_slugs, true) || !in_array($category->name, $remote_slugs, true)) {
					continue;
				}

				$categories[]  = $category;
				$known_slugs[] = $category->name;
			}
		}

		wp_send_json_success(
			(object) [
				$taxonomy => $categories,
				'source'  => $body ? 'built-in+remote' : 'built-in',
			]
		);
	}

	/**
	 * Which categories the server actually has templates in, for this plugin.
	 *
	 * @param string $type
	 * @return array
	 */
	private function remote_category_slugs($type) {
		$body = $this->remote(
			'blocks',
			[
				'type'   => $type,
				'plugin' => self::REMOTE_PLUGIN,
				'fields' => 'category',
				'start'  => 0,
				'end'    => 10000,
				'limit'  => 1000,
			]
		);

		if (!$body || !isset($body->patterns) || !is_array($body->patterns)) {
			return [];
		}

		$slugs = [];

		foreach ($body->patterns as $pattern) {
			if (isset($pattern->category) && is_array($pattern->category)) {
				$slugs = array_merge($slugs, $pattern->category);
			}
		}

		return array_values(array_unique($slugs));
	}

	/**
	 * One page of templates.
	 *
	 * The built-ins are answered on the first page only, and the remote list
	 * carries on paging beneath them. Interleaving two paginations properly
	 * would mean holding the whole remote catalogue in memory to sort it, which
	 * is a lot of work to reorder five cards.
	 *
	 * @return void
	 */
	public function templates() {
		$this->guard();

		$type     = $this->requested_type();
		$category = sanitize_text_field(wp_unslash($_POST['category'] ?? 'all')); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
		$page     = max(1, absint(wp_unslash($_POST['pageNumber'] ?? 1))); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
		$per_page = absint(wp_unslash($_POST['perPage'] ?? self::PER_PAGE_SIZES[0])); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
		// A search longer than any template title is cut.
		$search   = mb_substr(sanitize_text_field(wp_unslash($_POST['search'] ?? '')), 0, self::MAX_SEARCH_LENGTH); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.

		/*
		 * The page size, category and page number end up in the cache key of
		 * the remote request, so each is held to what the library really
		 * sends. Without this, anyone who may edit posts could leave behind any
		 * number of afaq_tpl_ transients, each after a request to the template
		 * server, just by changing these values.
		 */

		// Only the sizes the library asks for: 9 per page, 100 for Favorites.
		if (!in_array($per_page, self::PER_PAGE_SIZES, true)) {
			$per_page = self::PER_PAGE_SIZES[0];
		}

		// "all", a built-in category, or a category the template server lists
		// for this plugin (that list is fetched under one fixed cache key).
		$known_categories = array_merge(
			['', 'all'],
			'patterns' === $type ? wp_list_pluck(BuiltIn::categories(), 'name') : [],
			$this->remote_category_slugs($type)
		);

		if (!in_array($category, $known_categories, true)) {
			wp_send_json_success((object) ['patterns' => [], 'count' => 0]);
		}

		// Nothing past the last page: answered without asking the server.
		$total     = $this->total_for($type, $category);
		$last_page = max(1, (int) ceil($total / $per_page));

		if ($page > $last_page) {
			wp_send_json_success((object) ['patterns' => [], 'count' => $total]);
		}

		$all_builtin = BuiltIn::query($type, $category, $search);
		$offset      = ($page - 1) * $per_page;
		$patterns    = array_slice($all_builtin, $offset, $per_page);

		$body = $this->remote(
			'blocks',
			[
				'type'     => $type,
				'start'    => $page - 1,
				'end'      => $page,
				'limit'    => $per_page,
				'plugin'   => self::REMOTE_PLUGIN,
				'category' => $category,
				'keywords' => $search,
				'fields'   => 'ID,category,keywords,original_content,thumbnail,title,preview_url',
			]
		);

		if ($body && isset($body->patterns) && is_array($body->patterns)) {
			$patterns = array_merge($patterns, $body->patterns);
		}

		// The server does not say how many templates match a search, so a full
		// page from it counts as "at least one more".
		if ('' !== $search) {
			$total = count($all_builtin);

			if ($body && ($body->received ?? 0) >= $per_page) {
				$total = max($total, $page * $per_page + 1);
			}
		}

		// `count` is how many there are altogether, not how many are in this
		// page — the library divides it by the page size to decide whether to
		// offer Load More.
		wp_send_json_success(
			(object) [
				'patterns' => $patterns,
				'count'    => $total,
			]
		);
	}

	/**
	 * An address from the template server, kept only when it is on one of the
	 * given hosts. Any other address becomes '': the library then shows its
	 * placeholder instead of the thumbnail, or no Preview link, so it never
	 * loads or opens a server the readme does not name.
	 *
	 * @param mixed    $url   Address from the template server.
	 * @param string[] $hosts Allowed hosts.
	 * @return string
	 */
	private static function allowed_url($url, array $hosts) {
		if (!is_string($url)) {
			return '';
		}

		$url  = esc_url_raw($url, ['http', 'https']);
		$host = wp_parse_url($url, PHP_URL_HOST);

		return is_string($host) && in_array(strtolower($host), $hosts, true) ? $url : '';
	}

	/**
	 * How many templates match a category, across both sources.
	 *
	 * @param string $type
	 * @param string $category
	 * @return int
	 */
	private function total_for($type, $category) {
		$counts = $this->all_counts($type);

		if ('' === $category || 'all' === $category) {
			return (int) $counts['all'];
		}

		return (int) ($counts['categories'][$category]['total'] ?? 0);
	}

	/**
	 * How many templates there are, free and pro, overall and per category.
	 *
	 * @return void
	 */
	public function template_counts() {
		$this->guard();

		wp_send_json_success($this->all_counts($this->requested_type()));
	}

	/**
	 * How many templates there are across both sources, overall and per
	 * category: { all, categories: { slug: { total } } }.
	 *
	 * Shared by the counts endpoint and by the template list, which needs the
	 * same figure to know whether there is another page to offer.
	 *
	 * @param string $type
	 * @return array
	 */
	private function all_counts($type) {
		$counts = 'patterns' === $type ? BuiltIn::counts() : ['all' => 0, 'categories' => []];

		$body = $this->remote(
			'blocks',
			[
				'type'   => $type,
				'plugin' => self::REMOTE_PLUGIN,
				'fields' => 'ID,category',
				'limit'  => 10000,
				'start'  => 0,
				'end'    => 10000,
			]
		);

		if ($body && isset($body->patterns) && is_array($body->patterns)) {
			foreach ($body->patterns as $template) {
				$categories = isset($template->category) && is_array($template->category) ? $template->category : [];

				$counts['all']++;

				foreach ($this->content_categories($categories) as $slug) {
					if (!isset($counts['categories'][$slug])) {
						$counts['categories'][$slug] = ['total' => 0];
					}

					$counts['categories'][$slug]['total']++;
				}
			}
		}

		return $counts;
	}

	/**
	 * Turn a template's markup into something ready to insert.
	 *
	 * @return void
	 */
	public function template_import() {
		$this->guard();

		try {
			// Block markup: sanitize_template_content() runs every block's HTML and
			// every markup attribute through wp_kses() (post tags + SVG icons).
			// Plain wp_kses_post() on the whole string would strip the icons
			// stored in block attributes and re-encode their text.
			// phpcs:ignore WordPress.Security.NonceVerification.Missing, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- guard() verifies the nonce first; sanitized by sanitize_template_content().
			$content = self::sanitize_template_content(wp_unslash($_POST['original_content'] ?? ''));

			/*
			 * Sideloading downloads the template's images from the template
			 * servers into the media library, so it needs the connection and a
			 * user who may upload. Otherwise the markup is returned with its
			 * image URLs as they are. The bundled templates use the plugin's own
			 * images, so they import the same either way.
			 */
			$data = self::has_consent() && current_user_can('upload_files') ? Image::instance()->maybe_import_images($content) : $content;

			wp_send_json_success($data);
		} catch (\Throwable $th) {
			// The exception text can hold server paths; it stays on the server.
			wp_send_json_error(__('The template could not be imported. Please try again.', 'faq-and-answers'));
		}
	}

	/**
	 * Read, and optionally write, the current user's favourite templates.
	 *
	 * Favourites belong to the person who marked them: they are stored per
	 * user (a user option, so per site on multisite), not in one site-wide
	 * option that every author could overwrite.
	 *
	 * Up to 2.5.6 they were one site-wide option. A user who has no
	 * favourites of their own yet starts from that list, so nobody loses the
	 * favourites they had; the old option is left as it is and removed with
	 * the plugin's data on uninstall.
	 *
	 * @return void
	 */
	public function template_favorites() {
		$this->guard();

		$user_id = get_current_user_id();
		$empty   = ['patterns' => [], 'pages' => []];

		if (isset($_POST['favorites'])) { // phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
			// The JSON string is sanitized before it is decoded (it holds only
			// template ids), and every decoded value is cast through absint() below.
			// phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
			$raw = json_decode(sanitize_text_field(wp_unslash($_POST['favorites'])), true);
			$raw = is_array($raw) ? $raw : [];

			update_user_option(
				$user_id,
				self::FAVORITES_USER_OPTION,
				[
					'patterns' => self::ids($raw['patterns'] ?? []),
					'pages'    => self::ids($raw['pages'] ?? []),
				]
			);
		}

		$favorites = get_user_option(self::FAVORITES_USER_OPTION, $user_id);

		if (!is_array($favorites)) {
			$legacy    = get_option(self::LEGACY_FAVORITES_OPTION, $empty);
			$favorites = is_array($legacy) ? $legacy : $empty;
		}

		wp_send_json_success(
			[
				'patterns' => self::ids($favorites['patterns'] ?? []),
				'pages'    => self::ids($favorites['pages'] ?? []),
			]
		);
	}

	/**
	 * Sanitize template block markup sent back by the template library.
	 *
	 * Each block is sanitized on its own: its HTML through wp_kses() with the
	 * post tags plus SVG icons, and every attribute string that holds markup
	 * (an icon, an answer with <strong> or <br>) the same way. Plain-text
	 * attributes have no tags to strip and are kept as they are, so a heading
	 * like "Care & Hanging" is not turned into "Care &amp; Hanging".
	 * serialize_blocks() then writes the block comments again, encoding the
	 * attributes the way core does.
	 *
	 * @param string $content Serialized block markup.
	 * @return string
	 */
	private static function sanitize_template_content($content) {
		if (!is_string($content) || '' === $content) {
			return '';
		}

		return serialize_blocks(self::sanitize_blocks(parse_blocks($content)));
	}

	/**
	 * @param array[] $blocks Parsed blocks.
	 * @return array[]
	 */
	private static function sanitize_blocks($blocks) {
		$allowed = self::allowed_template_html();

		foreach ($blocks as $i => $block) {
			$blocks[$i]['blockName']    = is_string($block['blockName']) && preg_match('#^[a-z][a-z0-9-]*(/[a-z][a-z0-9-]*)?$#', $block['blockName']) ? $block['blockName'] : null;
			$blocks[$i]['attrs']        = self::sanitize_attribute(is_array($block['attrs']) ? $block['attrs'] : [], $allowed);
			$blocks[$i]['innerHTML']    = self::kses_template_html((string) $block['innerHTML'], $allowed);
			$blocks[$i]['innerBlocks']  = self::sanitize_blocks(is_array($block['innerBlocks']) ? $block['innerBlocks'] : []);
			$blocks[$i]['innerContent'] = array_map(
				function ($chunk) use ($allowed) {
					return is_string($chunk) ? self::kses_template_html($chunk, $allowed) : null;
				},
				is_array($block['innerContent']) ? $block['innerContent'] : []
			);
		}

		return $blocks;
	}

	/**
	 * @param mixed $value      A block attribute value.
	 * @param array $allowed    Allowed HTML.
	 * @return mixed
	 */
	private static function sanitize_attribute($value, $allowed) {
		if (is_array($value)) {
			$clean = [];

			foreach ($value as $key => $item) {
				$clean[is_int($key) ? $key : sanitize_text_field($key)] = self::sanitize_attribute($item, $allowed);
			}

			return $clean;
		}

		if (is_string($value)) {
			return false === strpos($value, '<') ? $value : self::kses_template_html($value, $allowed);
		}

		return is_bool($value) || is_int($value) || is_float($value) || null === $value ? $value : '';
	}

	/**
	 * wp_kses(), then the SVG attribute names it lower-cases put back.
	 *
	 * The block reads its icons as XML (safeSVG()), where attribute names
	 * are case-sensitive: "viewbox" is not "viewBox", and an icon without its
	 * viewBox is drawn at the wrong size.
	 *
	 * @param string $html    Markup.
	 * @param array  $allowed Allowed HTML.
	 * @return string
	 */
	private static function kses_template_html($html, $allowed) {
		$clean = wp_kses($html, $allowed);

		if (false === stripos($clean, '<svg')) {
			return $clean;
		}

		return preg_replace_callback(
			'#<svg\b[^>]*>#i',
			function ($tag) {
				return str_replace([' viewbox=', ' preserveaspectratio='], [' viewBox=', ' preserveAspectRatio='], $tag[0]);
			},
			$clean
		);
	}

	/**
	 * Post HTML plus the SVG tags the FAQ icons use.
	 *
	 * @return array
	 */
	private static function allowed_template_html() {
		static $allowed = null;

		if (null !== $allowed) {
			return $allowed;
		}

		$svg_attrs = array_fill_keys(
			['class', 'aria-hidden', 'role', 'focusable', 'fill', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'stroke-dasharray', 'stroke-opacity', 'opacity', 'transform', 'style'],
			true
		);

		$allowed = array_merge(
			wp_kses_allowed_html('post'),
			[
				'svg'      => $svg_attrs + array_fill_keys(['xmlns', 'viewbox', 'width', 'height', 'preserveaspectratio'], true),
				'g'        => $svg_attrs,
				'title'    => [],
				'path'     => $svg_attrs + ['d' => true],
				'circle'   => $svg_attrs + array_fill_keys(['cx', 'cy', 'r'], true),
				'ellipse'  => $svg_attrs + array_fill_keys(['cx', 'cy', 'rx', 'ry'], true),
				'line'     => $svg_attrs + array_fill_keys(['x1', 'y1', 'x2', 'y2'], true),
				'polyline' => $svg_attrs + ['points' => true],
				'polygon'  => $svg_attrs + ['points' => true],
				'rect'     => $svg_attrs + array_fill_keys(['x', 'y', 'width', 'height', 'rx', 'ry'], true),
			]
		);

		return $allowed;
	}

	/**
	 * A clean list of template ids.
	 *
	 * @param mixed $ids
	 * @return int[]
	 */
	private static function ids($ids) {
		$ids = array_values(array_unique(array_filter(array_map('absint', (array) $ids))));

		// The list is saved from the request, so its size has a limit:
		// far more favourites than the library holds templates.
		return array_slice($ids, 0, self::MAX_FAVORITES);
	}
}
