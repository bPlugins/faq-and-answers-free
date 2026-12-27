import { __ } from "@wordpress/i18n";
import { PanelBody, SelectControl, ToggleControl } from "@wordpress/components";
import { themeOptions } from "../../../../utils/options";
import { panelIcon, themeSwitch, updateData } from "../../../../utils/functions";
// Direct paths, not the bpl-tools/Components barrel — see the note in Style.js.

import { lazy, Suspense } from "react";
import ItemsPanel from '../../ItemsPanel';
import FaqItemPanel from '../FaqItemPanel/FaqItemPanel';
import Notice from '../../../../../../bpl-tools/Components/Notice';
import ProFeaturesCard from './ProFeaturesCard';
const IconLibrary = lazy(() =>
  import(
    /* webpackChunkName: "icon-library" */ "../../../../../../bpl-tools/Components/IconLibrary/IconLibrary"
  )
);

const General = ({ attributes, setAttributes, pricingUrl }) => {
  const { theme = '', enableFaqSchema = false, activeItem, faqIcon = {} } = attributes || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Theme Switch", "faq-and-answers")}
        initialOpen={false}
      >
        <SelectControl
          label={__("Theme", "faq-and-answers")}
          labelPosition="left"
          value={theme}
          options={themeOptions}
          onChange={(v) => {
            const newAttrs = themeSwitch(v, attributes);
            setAttributes(newAttrs);
          }}
        />
      </PanelBody>
      <PanelBody title={__('FAQ Schema Settings', 'faq-and-answers')} initialOpen={true}>
        <ToggleControl
          className='mt-10'
          label={__('Enable FAQ Schema', 'faq-and-answers')}
          checked={enableFaqSchema}
          onChange={(value) => setAttributes({ enableFaqSchema: value })}
        />
        {/* Schema.js adds one FAQ schema per page: the first FAQ block with it on. */}
        {enableFaqSchema && <Notice status='warning' isIcon={true} className='afaq-mt10'>
          {__('A page gets one FAQ schema: if several FAQ blocks on the same page have it on, only the first one is used. Keep it on in one block per page.', 'faq-and-answers')}
        </Notice>}
        <Notice status='info' isIcon={true} className='afaq-mt10'>
          {__('A limit on the FAQ items in the schema is available in Awesome FAQ Pro, a separate plugin.', 'faq-and-answers')}
        </Notice>
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("FAQ Item", "faq-and-answers")}
        initialOpen={true}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="faqData"
          activeIndex={activeItem}
          newItem={{
            "categories": "General",
            "question": "What services do you offer?",
            "answer": "We offer a comprehensive range of services including web development, cloud solutions, digital marketing, and technical support. Our team of experts is dedicated to providing high-quality solutions tailored to your specific needs."
          }}
          ItemSettings={FaqItemPanel}
          design="sortable"
          // Every theme of this plugin titles its items by question. ("Theme One" is
          // stored as themeThirteen, so a theme list here left it titled "General".)
          title="question"
        />

      </PanelBody>
      {
        ['themeTwo', 'themeNine'].includes(theme) ? null : <PanelBody
          className="bPlPanelBody"
          title={__("FAQ Icon", "faq-and-answers")}
          initialOpen={false}
        >

          <Suspense fallback={<div>{__('Loading icons…', 'faq-and-answers')}</div>}>
            <IconLibrary
              className='afaq-mt20'
              label={__('Open', 'faq-and-answers')}
              value={panelIcon(faqIcon?.open)}
              onChange={(v) => setAttributes({
                faqIcon: updateData(faqIcon, v, 'open')
              })}
            />
            <IconLibrary
              className='afaq-mt20'
              label={__('Close', 'faq-and-answers')}
              value={panelIcon(faqIcon?.close)}
              onChange={(v) => setAttributes({
                faqIcon: updateData(faqIcon, v, 'close')
              })}
            />
          </Suspense>
        </PanelBody>
      }
      <ProFeaturesCard pricingUrl={pricingUrl} />
    </>
  );
};

export default General;
