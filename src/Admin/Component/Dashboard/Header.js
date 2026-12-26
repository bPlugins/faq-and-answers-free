import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../../bpl-tools/Components/Button/Button';
import { arrowRightIcon } from '../../../../../bpl-tools/Admin/utils/icons';

/**
 * Dashboard header: the shared one, with the buttons of bpl-tools/Admin/Header/Free.
 *
 * Free puts a padlock on "Upgrade Pro", which would read as a locked feature of
 * this plugin; here it is a plain arrow.
 */
const Header = (props) => <HeaderBase {...props} buttons={<>
	{props.displayOurPlugins && <a className='linkButton' href='#our-plugins'>{__('Our Plugins', 'faq-and-answers')}</a>}

	<Button className='upgrade' href='#pricing'>
		{arrowRightIcon}
		{__('Upgrade Pro', 'faq-and-answers')}
	</Button>
</>} />;
export default Header;
