import Blocks from './BlockManager';

import ProBlocks from './ProBlocks';

/**
 * The dashboard's Blocks page.
 *
 * First the plugin's own block manager (BlockManager/), with this plugin's own block and its on/off
 * switch. Then, as a separate section, the blocks of Awesome FAQ Pro for
 * information (see ProBlocks.js).
 */
const BlocksPage = (props) => (
	<>
		<Blocks {...props} />

		<ProBlocks />
	</>
);

export default BlocksPage;
