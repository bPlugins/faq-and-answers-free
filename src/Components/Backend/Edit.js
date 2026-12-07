import { useBlockProps } from "@wordpress/block-editor";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import { withSelect } from "@wordpress/data";
//import ClipBoard from '../../shortcode/ShortcodeCopier';
import ThemeSwitch from '../Common/themes/ThemeSwitch/ThemeSwitch';
import FrontShortCode from "./FrontendShortCode";
import { setGoogleFonts } from "../../../../bpl-tools/utils/googleFonts";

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
  const { attributes, setAttributes, clientId, device, postType, postId } = props;

  return (
    <>
      <Settings {...{ attributes, setAttributes }} clientId={clientId} device={device} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} device={device} />

        <div className='faq-main-wrapper'>
          {postType == "faq_cpt" && (
            <FrontShortCode shortCode={`[afaq id=${postId}]`} />
          )} 
          <ThemeSwitch {...{ attributes, setAttributes }} />

        </div>

      </div>
    </>
  );
};

export default withSelect((select) => {
  const { getDeviceType, getCurrentPostId, getCurrentPostType } =
    select("core/editor");

  return {
    device: getDeviceType ? getDeviceType()?.toLowerCase() : "desktop",
    postType: getCurrentPostType(),
    postId: getCurrentPostId(),
  };
})(Edit);
