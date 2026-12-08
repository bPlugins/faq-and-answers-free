import { __ } from "@wordpress/i18n";

/**
 * Upsell card shown to free users in the General tab, under FAQ Icon.
 * Colours follow the dashboard brand tokens (#0B81EE / #8C74FD).
 */
const proFeatures = [
  __("Premium FAQ Themes & Layouts", "faq-and-answers"),
  __("AI-Powered FAQ Builder (Q&A, Layouts & Designs)", "faq-and-answers"),
  __("Analytics Dashboard for Questions & Clicks", "faq-and-answers"),
  __("WooCommerce Product FAQ + AI Generator", "faq-and-answers"),
];

const ProFeaturesCard = ({ pricingUrl }) => (
  <div className="faa-pro-features-card">
    <span className="faa-pro-features-card__badge">{__("PRO", "faq-and-answers")}</span>
    <h4 className="faa-pro-features-card__title">
      {__("Get more with Awesome FAQ Pro", "faq-and-answers")}
    </h4>
    <ul className="faa-pro-features-card__list">
      {proFeatures.map((feature) => (
        <li key={feature}>
          <span className="dashicons dashicons-yes-alt" aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
    <a className="faa-pro-features-card__btn" href={pricingUrl} target="_blank" rel="noopener noreferrer">
      {__("Upgrade to Pro", "faq-and-answers")}
    </a>
  </div>
);

export default ProFeaturesCard;
