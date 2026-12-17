<?php
namespace AFAQ\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class Image
{
	/**
	 * The only hosts template images are downloaded from.
	 *
	 * The markup handed to maybe_import_images() comes from the browser, so
	 * whatever URLs it holds are the sender's choice. Downloading is limited
	 * to the bPlugins servers the Template Library's images are published on;
	 * a URL on any other host is left in the markup as it is and never fetched.
	 * Matched against the whole host name, never as a substring.
	 */
	const ALLOWED_HOSTS = array(
		'templates.bplugins.com',
		'forum.bplugins.com',
		'csb.bplugins.com',
	);

	/**
	 * Largest image that is downloaded, in bytes.
	 */
	const MAX_BYTES = 10485760; // 10 MB.

	private $already_imported_ids = array();

	private static $instance = null;

	public function __construct()
	{
	}

	public function maybe_import_images($content)
	{
		preg_match_all('#\bhttps?://[^,\s()<>]+(?:\([\w\d]+\)|([^,[:punct:]\s]|/))#', $content, $match);

		$all_links = array_unique($match[0]);

		if (empty($all_links)) {
			return $content;
		}

		$link_mapping = array();
		$image_links = array();
		$other_links = array();

		foreach ($all_links as $key => $link) {
			if ($this->is_valid_image($link)) {

				if (
					false === strpos($link, '-150x') &&
					false === strpos($link, '-300x') &&
					false === strpos($link, '-1024x')
				) {
					$image_links[] = $link;
				}
			} else {
				$other_links[] = $link;
			}
		}

		if (!empty($image_links)) {
			foreach ($image_links as $key => $image_url) {
				$image = array(
					'url' => $image_url,
					'id' => 0,
				);
				$downloaded_image = $this->import($image);

				$link_mapping[$image_url] = $downloaded_image['url'];
			}
		}

		foreach ($link_mapping as $old_url => $new_url) {
			$old_url = (string) $old_url;
			$content = str_replace($old_url, $new_url, $content);

			$old_url = str_replace('/', '/\\', $old_url);
			$new_url = str_replace('/', '/\\', $new_url);
			$content = str_replace($old_url, $new_url, $content);
		}
		return $content;
	}

	private function get_saved_image($attachment)
	{

		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- Custom image hash metadata lookup.
		$post_id = $wpdb->get_var($wpdb->prepare('SELECT `post_id` FROM `' . $wpdb->postmeta . '` WHERE `meta_key` = \'_afaq_templates_image_hash\' AND `meta_value` = %s;', $this->get_hash_image($attachment['url'])));

		/*
		 * Matched only by the hash of the source URL, which import() stores on
		 * every attachment it creates. There is no lookup by file name: any
		 * media file with the same name (a "photo-1.jpg" the site owner
		 * uploaded) would have been used in place of the template's image.
		 * An image this plugin imported that was later deleted is fetched again.
		 */
		if ($post_id && !wp_get_attachment_url($post_id)) {
			$post_id = 0;
		}

		if ($post_id) {
			$new_attachment = array(
				'id' => $post_id,
				'url' => wp_get_attachment_url($post_id),
			);
			$this->already_imported_ids[] = $post_id;

			return array(
				'status' => true,
				'attachment' => $new_attachment,
			);
		}

		return array(
			'status' => false,
			'attachment' => $attachment,
		);
	}

	public function import($attachment)
	{

		$saved_image = $this->get_saved_image($attachment);

		if ($saved_image['status']) {
			return $saved_image['attachment'];
		}

		// Checked here as well as in maybe_import_images(), so import() cannot
		// be used to fetch from another host by calling it directly.
		if (!$this->is_valid_image($attachment['url'])) {
			return $attachment;
		}

		$filename = basename((string) wp_parse_url($attachment['url'], PHP_URL_PATH));

		// Always over https, even when the template markup says http://. The
		// hash below still uses the URL as written, so an image imported
		// before keeps being found.
		$response = wp_safe_remote_get(
			set_url_scheme($attachment['url'], 'https'),
			array(
				'timeout' => 60,
				// No redirects: a redirect could lead off the allowed hosts.
				'redirection' => 0,
				'limit_response_size' => self::MAX_BYTES,
				// WordPress puts the site URL in its default User-Agent; this one
				// names only the plugin and its version, as in Templates::remote().
				'user-agent' => 'AwesomeFAQ/' . AFAQ_VERSION,
			)
		);

		if (200 !== (int) wp_remote_retrieve_response_code($response)) {
			return $attachment;
		}

		/*
		 * Too large: rejected, never saved cut short. The server's
		 * Content-Length is checked first. When it sends none,
		 * limit_response_size stops reading at MAX_BYTES, so a body that
		 * reaches the limit is taken as cut off and refused as well.
		 */
		$length = wp_remote_retrieve_header($response, 'content-length');

		if (is_numeric($length) && (int) $length > self::MAX_BYTES) {
			return $attachment;
		}

		$file_content = wp_remote_retrieve_body($response);

		if (empty($file_content) || strlen($file_content) >= self::MAX_BYTES) {
			return $attachment;
		}

		$upload = wp_upload_bits($filename, null, $file_content);

		// wp_upload_bits() answers with ['error' => …] and no 'file' key when
		// it refuses the write — a full disk, an unwritable uploads folder, or
		// a name whose extension the site does not allow. Reading $upload['file']
		// straight afterwards turned that into a notice and an attachment row
		// pointing at nothing.
		if (!empty($upload['error']) || empty($upload['file'])) {
			return $attachment;
		}

		// What was downloaded has to be an image, not merely named like one.
		// The URL came out of template markup, so its extension is the sender's
		// claim about the file; wp_getimagesize() reads the bytes instead.
		if (false === wp_getimagesize($upload['file'])) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		// wp_check_filetype_and_ext() reads the file's real type and checks
		// that its extension matches it and is allowed on this site. A file
		// whose name WordPress would have to correct (proper_filename) is
		// refused rather than saved under the wrong extension.
		$info = wp_check_filetype_and_ext($upload['file'], wp_basename($upload['file']));

		if (empty($info['type']) || empty($info['ext']) || !empty($info['proper_filename']) || 0 !== strpos($info['type'], 'image/')) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		$post = array(
			'post_title' => $filename,
			'guid' => $upload['url'],
			'post_mime_type' => $info['type'],
		);

		// Images are only imported through the wp_ajax_afaq_template_import
		// request, and admin-ajax.php already loads the admin image functions.
		// Should they ever be missing, the image is not imported and the
		// template keeps its original image URL, as for a failed download.
		if (!function_exists('wp_generate_attachment_metadata')) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		$post_id = wp_insert_attachment($post, $upload['file']);

		// Not saved to the Media Library: remove the downloaded file and keep
		// the template's original image URL, as for any other failed download.
		if (!$post_id || is_wp_error($post_id)) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		wp_update_attachment_metadata(
			$post_id,
			wp_generate_attachment_metadata($post_id, $upload['file'])
		);
		update_post_meta($post_id, '_afaq_templates_image_hash', $this->get_hash_image($attachment['url']));

		$new_attachment = array(
			'id' => $post_id,
			'url' => $upload['url'],
		);

		$this->already_imported_ids[] = $post_id;

		return $new_attachment;
	}

	public function get_hash_image($attachment_url)
	{
		return sha1($attachment_url);
	}

	public static function instance()
	{
		if (null === self::$instance) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Whether a URL is a template image this plugin may download.
	 *
	 * True only for an http(s) URL with no port, user or password, on one of
	 * ALLOWED_HOSTS, whose path ends in an image extension. Everything else
	 * is left untouched in the imported markup.
	 *
	 * @param string $link URL found in the template markup.
	 * @return bool
	 */
	public function is_valid_image($link = '')
	{
		if (!is_string($link) || '' === $link) {
			return false;
		}

		$parts = wp_parse_url($link);

		if (empty($parts['scheme']) || empty($parts['host']) || empty($parts['path'])) {
			return false;
		}

		if (!in_array(strtolower($parts['scheme']), array('http', 'https'), true)) {
			return false;
		}

		// A port or credentials are never part of a template image URL.
		if (isset($parts['port']) || isset($parts['user']) || isset($parts['pass'])) {
			return false;
		}

		if (!in_array(strtolower($parts['host']), self::ALLOWED_HOSTS, true)) {
			return false;
		}

		$extension = strtolower(pathinfo($parts['path'], PATHINFO_EXTENSION));

		return in_array($extension, array('jpg', 'jpeg', 'png', 'gif', 'webp'), true);
	}
}
