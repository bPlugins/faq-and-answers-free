import { __ } from '@wordpress/i18n';

import { demoIcon, docsIcon } from '../../../../../bpl-tools/utils/icons';

/**
 * One block of this plugin, with its on/off switch.
 *
 * Every block listed here is part of this plugin and works without any other
 * plugin, so there is no lock and no upgrade link. A block marked `required`
 * cannot be switched off: its switch is shown on and disabled.
 *
 * @param {object}   props
 * @param {object}   props.block                {name, title, icon, demo?, docs?, badge?, required?}
 * @param {string[]} props.disableBlockName     Names of the blocks switched off.
 * @param {Function} props.handleCheckboxChange Called with (name, checked).
 * @param {boolean}  props.isSaving             True while a save is running.
 * @param {boolean}  [props.isLinks]            Show the demo and docs links.
 */
const Block = ({ block, disableBlockName, handleCheckboxChange, isSaving, isLinks = true }) => {
	const { name, title, icon, demo, docs, badge = '', required = false } = block;
	const isRequired = true === required;
	const isEnabled = isRequired || !disableBlockName.includes(name);

	return <div className={`block ${isEnabled ? '' : 'disabled'}`}>
		<div className='icon'>{icon}</div>

		<div className='name'>
			<p className='blockTitle'>{title}</p>
		</div>

		{isLinks && <>
			{demo && <a className='actionBtn' href={demo} target='_blank' rel='noopener noreferrer' aria-label={`${title}: ${__('live demo (opens in a new tab)', 'faq-and-answers')}`}>
				{demoIcon}
			</a>}

			{docs && <a className='actionBtn' href={docs} target='_blank' rel='noopener noreferrer' aria-label={`${title}: ${__('documentation (opens in a new tab)', 'faq-and-answers')}`}>
				{docsIcon}
			</a>}
		</>}

		{badge && <p className='blockBadge'>{badge}</p>}

		{isRequired && <p className='blockBadge blockRequiredBadge'>{__('Required', 'faq-and-answers')}</p>}

		<label className='toggleSwitch'>
			<input
				type='checkbox'
				checked={isEnabled}
				onChange={(e) => !isRequired && handleCheckboxChange(name, e.target.checked)}
				disabled={isSaving || isRequired}
				aria-label={title}
			/>
			<span className='slider'></span>
		</label>
	</div>;
};

export default Block;
