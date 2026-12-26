import { __ } from "@wordpress/i18n";
import { useDispatch, useSelect } from "@wordpress/data";
// The core/preferences store (WordPress 6.1+), by name: no extra package.
const preferencesStore = "core/preferences";

/**
 * Upsell card shown to free users in the General tab, under FAQ Icon.
 * Colours follow the dashboard brand tokens (#0B81EE / #8C74FD).
 *
 * It names the separate Awesome FAQ Pro plugin in plain words and has no
 * "PRO" badge: a badge in the block settings reads as a locked setting of
 * this plugin (WordPress.org guideline 5), and nothing here is locked.
 *
 * "Hide" removes it for good for that user: the choice is kept in the block
 * editor's own user preferences (saved by WordPress with the user, so it
 * holds on every device), and the card is not shown again.
 */
const PREF_SCOPE = "faq-and-answers";
const PREF_HIDDEN = "proCardHidden";
const proFeatures = [
  __("Premium FAQ Themes & Layouts", "faq-and-answers"),
  __("AI-Powered FAQ Builder (Q&A, Layouts & Designs)", "faq-and-answers"),
  __("Analytics Dashboard for Questions & Clicks", "faq-and-answers"),
  __("WooCommerce Product FAQ + AI Generator", "faq-and-answers"),
];

const ProFeaturesCard = ({ pricingUrl }) => {
  // Guarded: an editor without the preferences store simply keeps the card.
  const hidden = useSelect((select) => !!select(preferencesStore)?.get?.(PREF_SCOPE, PREF_HIDDEN), []);
  const { set } = useDispatch(preferencesStore) || {};

  if (hidden) {
    return null;
  }

  return (
  <div className="afaq-pro-features-card">
    <h4 className="afaq-pro-features-card__title">
      {__("Get more with Awesome FAQ Pro", "faq-and-answers")}
    </h4>
    <ul className="afaq-pro-features-card__list">
      {proFeatures.map((feature) => (
        <li key={feature}>
          <span className="dashicons dashicons-yes-alt" aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
    <a className="afaq-pro-features-card__btn" href={pricingUrl} target="_blank" rel="noopener noreferrer">
      {__("Upgrade to Pro", "faq-and-answers")}
    </a>
    {set && <button type="button" className="afaq-pro-features-card__hide" onClick={() => set(PREF_SCOPE, PREF_HIDDEN, true)}>
      {__("Hide", "faq-and-answers")}
    </button>}
  </div>
  );
};

export default ProFeaturesCard;
