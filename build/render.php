<?php
if (!defined('ABSPATH')) {
	exit;
}
$afaq_id = wp_unique_id('bBlocksTestPurpose-');

// Bundled sample photos are stored by file name; give the browser a URL.
// $attributes is passed in by WordPress and left untouched; the resolved copy
// gets a prefixed name of its own.
$afaq_attributes = class_exists('AFAQ_Block') ? AFAQ_Block::resolveSampleImages($attributes) : $attributes;

// Design values go into a <style> element on the front end; keep them from
// closing the block's CSS rule. Only this copy is cleaned, not the saved block.
$afaq_attributes = class_exists('AFAQ_Block') ? AFAQ_Block::sanitizeDesignValues($afaq_attributes) : $afaq_attributes;
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> id='<?php echo esc_attr($afaq_id); ?>'
	data-attributes='<?php echo esc_attr(wp_json_encode($afaq_attributes)); ?>'
	data-faq-title='<?php echo esc_attr(!empty($afaq_attributes['faqTitle']) ? $afaq_attributes['faqTitle'] : get_the_title()); ?>'
	data-faq-id='<?php echo esc_attr(!empty($afaq_attributes['faqId']) ? $afaq_attributes['faqId'] : 0); ?>'>
</div>