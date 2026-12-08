/**
 * Tabbed getting-started guide on the Welcome page.
 *
 * The plugin's own copy of bpl-tools/Admin/Welcome/GettingStarted, without the
 * "Watch Tutorial" video: this plugin has no tutorial video, so the shared
 * component's YouTube player was never used, and nothing is embedded here.
 * Styles come from the shared component.
 *
 * @param {object}		props
 * @param {object[]}	props.tabs		- [{key, label, icon?, docs?, steps: [{num, title, body, link?: {url, label}}]}]
 * `body` is rendered as HTML (static text from src/Admin/utils/data.js).
 * @param {object}		[props.pages]	- {docs?} — URL for the "Read Documentation" link at the bottom
 */
import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';

import '../../../../../bpl-tools/Admin/Welcome/GettingStarted/style.scss';

const GettingStarted = ({ tabs = [], pages }) => {
	const [active, setActive] = useState(0);

	if (!tabs?.length) return null;

	const activeTab = tabs[active] || {};
	const { docs: tabDocs, label } = activeTab;

	const docsUrl = tabDocs || pages?.docs || 'https://bplugins.com/docs/';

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
				{tabs.map(tab => <div
					key={tab.key}
					className='tabPanel'
					role='tabpanel'
					aria-hidden={tabs[active].key !== tab.key}
				>
					<div className='steps'>
						{tab.steps.map(step => <div key={step.num} className='step'>
							<span className='stepNum'>{step.num}</span>

							<div className='stepBody'>
								<h3>{step.title}</h3>
								<p dangerouslySetInnerHTML={{ __html: step.body }} />
								{step.link && <a className='stepLink' href={step.link.url}>{step.link.label} →</a>}
							</div>
						</div>)}
					</div>
				</div>)}
			</div>
		</div>

		<div className='docs'>
			<div>
				<h3>{tabDocs ? sprintf(
					/* translators: %s: Getting started tab label. */
					__('Read the %s Documentation', 'faq-and-answers'),
					label
				) : __('Read the Full Documentation', 'faq-and-answers')}</h3>
				{!tabDocs && <p>{__('Browse guides, settings reference, and examples for every feature.', 'faq-and-answers')}</p>}
			</div>

			<div className='docsActions'>
				<a className='docsBtn' href={docsUrl} target='_blank' rel='noopener noreferrer'>{__('Read Documentation →', 'faq-and-answers')}</a>
			</div>
		</div>
	</div>;
};

export default GettingStarted;
