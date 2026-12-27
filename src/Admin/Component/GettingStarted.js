import { useState } from 'react';
import { createInterpolateElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Welcome/GettingStarted/style.scss';

/**
 * The Welcome page's Getting Started card: bpl-tools/Admin/Welcome/GettingStarted
 * with the same markup and styles, without its video and per-tab docs links,
 * which this plugin does not use.
 *
 * It is the plugin's own because the shared one prints each step as HTML. The
 * steps are translatable, so a translation could have put a script into the
 * dashboard. Here only plain <strong> and <code> become tags; anything else in
 * a translation is shown as text.
 *
 * @param {Object}   props
 * @param {Object[]} props.tabs    [{key, label, icon?, steps: [{num, title, body, link?: {url, label}}]}]
 * @param {Object}   [props.pages] {docs?}: the documentation link at the bottom.
 */
const GettingStarted = ({ tabs = [], pages }) => {
	const [active, setActive] = useState(0);

	if (!tabs?.length) {
		return null;
	}

	return <div className='bPlDashboardGettingStarted bPlDashboardCard'>
		<div className='header'>
			<h2>{__('Getting Started', 'faq-and-answers')}</h2>
			<p>{__('Pick how you\'d like to start with the plugin - the steps below adapt to your workflow.', 'faq-and-answers')}</p>
		</div>

		<div className='tabsNav' role='tablist'>
			{tabs.map((tab, index) => <button
				key={tab.key}
				type='button'
				role='tab'
				aria-selected={active === index}
				className={`tab ${active === index ? 'isActive' : ''}`}
				onClick={() => setActive(index)}
			>
				{tab.icon && <span className='tabIcon'>{tab.icon}</span>}
				<span>{tab.label}</span>
			</button>)}
		</div>

		<div className='tabsViewport'>
			<div className='tabsTrack' style={{ transform: `translateX(-${active * 100}%)` }}>
				{tabs.map((tab, index) => <div
					key={tab.key}
					className='tabPanel'
					role='tabpanel'
					aria-hidden={active !== index}
				>
					<div className='steps'>
						{tab.steps.map((step) => <div key={step.num} className='step'>
							<span className='stepNum'>{step.num}</span>

							<div className='stepBody'>
								<h3>{step.title}</h3>
								<p>{createInterpolateElement(step.body, { strong: <strong />, code: <code /> })}</p>
								{step.link && <a className='stepLink' href={step.link.url}>{step.link.label} →</a>}
							</div>
						</div>)}
					</div>
				</div>)}
			</div>
		</div>

		<div className='docs'>
			<div>
				<h3>{__('Read the Full Documentation', 'faq-and-answers')}</h3>
				<p>{__('Browse guides, settings reference, and examples for every feature.', 'faq-and-answers')}</p>
			</div>

			<div className='docsActions'>
				<a className='docsBtn' href={pages?.docs || 'https://bplugins.com/docs/'} target='_blank' rel='noopener noreferrer'>{__('Read Documentation →', 'faq-and-answers')}</a>
			</div>
		</div>
	</div>;
};

export default GettingStarted;
