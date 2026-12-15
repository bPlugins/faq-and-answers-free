<?php
// CLI only: writes cookies.txt (admin auth + logged-in cookies, valid 14 days) for lib-browser.mjs.
// php make-cookies.php <wp-root>
if (PHP_SAPI !== 'cli') { http_response_code(403); exit; }
$_SERVER['HTTP_HOST'] = 'wordpressdev.local';
define('WP_USE_THEMES', false);
require $argv[1] . '/wp-load.php';
$exp = time() + 14 * DAY_IN_SECONDS;
$lines = [AUTH_COOKIE . '=' . wp_generate_auth_cookie(1, $exp, 'auth'), LOGGED_IN_COOKIE . '=' . wp_generate_auth_cookie(1, $exp, 'logged_in')];
file_put_contents(__DIR__ . '/cookies.txt', implode("\n", $lines) . "\n");
echo "ok\n";
