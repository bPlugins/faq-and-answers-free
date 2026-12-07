import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Blocks from "../../../../bpl-tools/Admin/Blocks";
import Welcome from "../../../../bpl-tools/Admin/Welcome";
import Demos from "../../../../bpl-tools/Admin/Demos";
import Pricing from "../../../../bpl-tools/Admin/Pricing";
import FeatureCompare from "../../../../bpl-tools/Admin/FeatureCompare";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";
import Settings from "../../../../bpl-tools/Admin/Settings";

import Layout from "./Layout";
import GoogleFontsSetting from "./GoogleFontsSetting";
import blocks from "../utils/blocks";
import useBlocksSettings from "../utils/useBlocksSettings";
import { demoInfo, pricingInfo, settingsInfo, welcomeInfo } from "../utils/data";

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

          <Route path="blocks" element={<Blocks {...blocksProps} />} />

          <Route
            path="demos"
            element={<Demos {...props} demoInfo={demoInfo} />}
          />

          <Route
            path="pricing"
            element={
              <Pricing pricingInfo={pricingInfo} options={{}} {...props} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompare plans={["free", "pro"]} {...props} />}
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
