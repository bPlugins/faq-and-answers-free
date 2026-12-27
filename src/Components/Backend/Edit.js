import { useBlockProps } from "@wordpress/block-editor";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import { withSelect } from "@wordpress/data";
import ThemeSwitch from '../Common/themes/ThemeSwitch/ThemeSwitch';
import FrontShortCode from "./FrontendShortCode";
import { setGoogleFonts } from "../../../../bpl-tools/utils/googleFonts";
import { cls } from '../../utils/classNames';
import { withTextItems } from '../../utils/faqItems';

/*
 * Google Fonts load only after an administrator turns them on in Awesome FAQ >
 * Demo & Help > Settings. Both consts are printed by AFAQ_Block::editorGoogleFonts();
 * the settings URL is empty for anyone who cannot change the setting.
 */
setGoogleFonts({
  enabled: "undefined" !== typeof afaqgooglefonts && true === afaqgooglefonts,
  settingsUrl: "undefined" !== typeof afaqgooglefontsurl && "string" === typeof afaqgooglefontsurl ? afaqgooglefontsurl : "",
});


const Edit = (props) => {
  const { setAttributes, clientId, device, postType, postId } = props;
  const attributes = withTextItems(props.attributes);

  return (
    <>
      <Settings {...{ attributes, setAttributes }} clientId={clientId} device={device} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} device={device} />

        <div className={cls('faq-main-wrapper')}>
          {postType == "faq_cpt" && (
            <FrontShortCode shortCode={`[faq id=${postId}]`} />
          )} 
          <ThemeSwitch {...{ attributes, setAttributes }} />

        </div>

      </div>
    </>
  );
};

export default withSelect((select) => {
  // Appearance > Widgets has blocks but no post, so no "core/editor" store.
  const { getDeviceType, getCurrentPostId, getCurrentPostType } =
    select("core/editor") || {};

  return {
    device: getDeviceType ? getDeviceType()?.toLowerCase() : "desktop",
    postType: getCurrentPostType?.(),
    postId: getCurrentPostId?.(),
  };
})(Edit);
