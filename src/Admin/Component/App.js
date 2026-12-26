import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import BlocksPage from "./BlocksPage";
import Welcome from "./Welcome";
import Demos from "./Dashboard/Demos";
// PricingBase and FeatureCompareBase take the plan data from the plugin (productInfo),
// so the free plugin makes no request to api.bplugins.com. Our Plugins uses the
// list bundled in bpl-tools, so it makes no request to WordPress.org either.
import PricingBase from "../../../../bpl-tools/Admin/Pricing/Base";
import FeatureCompareBase from "../../../../bpl-tools/Admin/FeatureCompare/Base";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";
import Settings from "../../../../bpl-tools/Admin/Settings";

import Layout from "./Layout";
import GoogleFontsSetting from "./GoogleFontsSetting";
import blocks from "../utils/blocks";
import useBlocksSettings from "../utils/useBlocksSettings";
import { demoInfo, featureCompareInfo, pricingInfo, productInfo, settingsInfo, welcomeInfo } from "../utils/data";

const App = (props) => {
  const { adminUrl, action, nonce } = props;

  const { data, internalStatus, saveToBackend } = useBlocksSettings(action, nonce);

  // Shared by the Blocks page and the blocks card on the Welcome page.
  const blocksProps = {
    disabledBlocks: data,
    onChange: saveToBackend,
    allBlocks: blocks,
    status: internalStatus,
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} blocksProps={blocksProps} />} />

          <Route path="welcome" element={<Welcome {...props} {...welcomeInfo(adminUrl)} blocksProps={blocksProps} />} />

          <Route path="blocks" element={<BlocksPage {...blocksProps} />} />

          <Route
            path="demos"
            element={<Demos {...props} demoInfo={demoInfo} />}
          />

          <Route
            path="pricing"
            element={
              <PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={productInfo} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompareBase plans={["free", "pro"]} {...props} {...featureCompareInfo} product={productInfo} />}
          />

          <Route path="our-plugins" element={<OurPlugins {...props} />} />

          <Route
            path="settings"
            element={
              <Settings {...props} {...settingsInfo}>
                <GoogleFontsSetting {...props} />
              </Settings>
            }
          />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;
