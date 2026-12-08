/**
 * Values the Template Library needs that are the same everywhere in the plugin.
 *
 * `prefix` names this plugin's own things — the CSS class the library mounts
 * under, and the option its favourites are saved in (the endpoint appends
 * "FavoritesTemplates" to it, so changing this orphans anyone's saved list).
 */
export const prefix = 'afaq';

/**
 * Where "Get Pro" goes from inside the editor.
 *
 * Built from the site's own admin URL rather than hard-coded, so it still
 * works on a subdirectory install.
 */
export const pricingUrl = `${window.location.origin}/wp-admin/edit.php?post_type=faq_cpt&page=afaq_dashboard#/pricing`;
