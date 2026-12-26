<?php
if (!defined('ABSPATH')) {
	exit;
}
$afaq_id = wp_unique_id('afaq-');

// Sample images resolved, design values cleaned and the JSON encoded so that
// no saved text can turn into a tag in the browser (see attributesJson()).
// $attributes is passed in by WordPress and left untouched, and so is the
// saved block.
//
// The empty script tag tells view.js that this wrapper comes from here: users
// without unfiltered_html can type the wrapper into a post, but not a script
// tag (see src/utils/trustedAttributes.js).
$afaq_attributes_json = AFAQ_Block::attributesJson($attributes);
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> id='<?php echo esc_attr($afaq_id); ?>'
	data-attributes='<?php echo esc_attr($afaq_attributes_json); ?>'
	data-faq-title='<?php echo esc_attr(!empty($attributes['faqTitle']) ? $attributes['faqTitle'] : get_the_title()); ?>'
	data-faq-id='<?php echo esc_attr(!empty($attributes['faqId']) ? $attributes['faqId'] : 0); ?>'><script type="application/json" class="afaq-trusted"></script></div>