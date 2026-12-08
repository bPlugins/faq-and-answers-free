/**
 * Dashboard header: logo, plugin name, version, the nav, "Our Plugins" and
 * "Upgrade Pro".
 *
 * The plugin's own copy of bpl-tools/Admin/Header, without the premium-plan
 * branches: this is the free plugin, so the header is always the free one.
 * Styles come from the shared component.
 */
import { useState, cloneElement, isValidElement, Children } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '../../../../../bpl-tools/Components/Button/Button';
import { upgradeProIcon } from '../../../../../bpl-tools/Admin/utils/icons';

import '../../../../../bpl-tools/Admin/Header/style.scss';

/**
 * Dashboard page header — logo, plugin name, version badge, nav slot, and action buttons.
 *
 * @param {object}	props
 * @param {string}	props.name				- Plugin name displayed as <h1>
 * @param {string}	props.version				- Version string, rendered as v{version}
 * @param {object}	[props.media]				- {logo?} — plugin logo image URL
 * @param {boolean}	[props.displayOurPlugins]	- Shows the "Our Plugins" button when true
 * @param {React.ReactNode} [props.children]		- Nav links rendered between the plugin info and action buttons
 */
const Header = (props) => {
	const { name, media, version, displayOurPlugins, children } = props;
	const { logo } = media || {};
	const [isNavOpen, setIsNavOpen] = useState(false);

	// Inject 'open' class onto the nav child and close menu on link click
	const enhancedChildren = Children.map(children, child => {
		if (!isValidElement(child)) return child;
		const cls = child.props.className || '';
		if (!cls.includes('bPlDashboardNav')) return child;
		return cloneElement(child, {
			className: `${cls}${isNavOpen ? ' open' : ''}`,
			onClick: (e) => {
				child.props.onClick?.(e);
				setIsNavOpen(false);
			}
		});
	});

	return <div className='bPlDashboardHeader'>
		<div className='pluginInfo' wrap={true}>
			{logo && <img src={logo} alt={name || __('Plugin from bPlugins', 'faq-and-answers')} />}
			{name && <h1>{name}</h1>}
			{version && <div className='pluginVersion'>v{version}</div>}
		</div>

		<button
			className={`bplHamburger${isNavOpen ? ' open' : ''}`}
			onClick={() => setIsNavOpen(v => !v)}
			aria-label={__('Toggle navigation', 'faq-and-answers')}
			aria-expanded={isNavOpen}
		>
			<span />
			<span />
			<span />
		</button>

		{enhancedChildren}

		<div className='navButtons'>
			{displayOurPlugins && <a className='linkButton' href='#our-plugins'>{__('Our Plugins', 'faq-and-answers')}</a>}

			<Button className='upgrade' href='#pricing'>
				{upgradeProIcon}
				{__('Upgrade Pro', 'faq-and-answers')}
			</Button>
		</div>
	</div>
};
export default Header;