/**
 * Free vs Pro comparison page: plan cards, the feature table and a closing
 * call to the Pricing page.
 *
 * The plugin's own copy of bpl-tools/Admin/FeatureCompare. Same layout and
 * data, with plain wording: it says what Awesome FAQ Pro adds, never that
 * something here is locked (WordPress.org guideline 9). Styles come from the
 * shared component.
 */
import { useEffect, useState } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import SafeHTML from '../../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import { checkoutLinkProps } from '../../../../../bpl-tools/Admin/utils/checkout';
import '../../../../../bpl-tools/Admin/FeatureCompare/style.scss';

import { checkCircleIcon, closeIcon, searchIcon } from '../../../../../bpl-tools/Admin/utils/icons';

/**
 * Free vs Pro feature comparison table — fetches live plan data, renders plan price
 * cards, a searchable feature breakdown table, and a Pro CTA banner.
 *
 * @param {string[]} props.plans				- Plan names to compare, e.g. ['free', 'pro']
 * @param {object}	props.freemius				- {product_id} — spread from dashboardInfo via props. Buy buttons open the Freemius hosted checkout in a new tab
 * @param {object}	[props.hero]				- Override hero: {eyebrow?, title?, description?}
 * @param {object}	[props.ctaBanner]			- Override CTA banner: {title?, description?, ctaLabel?}
 * @param {object}	[props.planDescriptions]	- Override plan taglines: {free?, pro?}
 */
const FeatureCompare = ({ plans: planNames = ['free', 'pro'], freemius, hero: heroProp, ctaBanner: ctaBannerProp, planDescriptions }) => {
	const { product_id } = freemius || {};

	const [product, setProduct] = useState({});
	const [isLoading, setIsLoading] = useState(false);
	const [cycles, setCycles] = useState([]);
	const [cycle, setCycle] = useState('');
	const [query, setQuery] = useState('');

	useEffect(() => {
		if (!product_id) return;
		let mounted = true;
		setIsLoading(true);
		fetch(`https://api.bplugins.com/wp-json/bpl/v1/products/${product_id}`, { credentials: 'omit', referrerPolicy: 'no-referrer' })
			.then(r => r.ok ? r.json() : Promise.reject(`${r.status} ${r.statusText}`))
			.then(data => { if (mounted) setProduct(data); })
			.catch(() => { if (mounted) setProduct({}); })
			.finally(() => { if (mounted) setIsLoading(false); });
		return () => { mounted = false; };
	}, [product_id]);

	useEffect(() => {
		if (!product?.id) return;
		const visiblePlans = product?.plans?.filter(p => planNames.includes(p.name)) || [];
		const proPlan = visiblePlans.find(p => p.name !== 'free') || visiblePlans[0] || {};
		const singlePrices = proPlan?.pricing?.[0];

		if (singlePrices && typeof singlePrices === 'object') {
			const c = [];
			if (singlePrices.monthly !== undefined) c.push({ name: 'monthly', label: __('Monthly', 'faq-and-answers'), short: __('/mo · billed monthly', 'faq-and-answers') });
			if (singlePrices.annual !== undefined) c.push({ name: 'annual', label: __('Yearly', 'faq-and-answers'), short: __('/yr · billed yearly', 'faq-and-answers'), isDefault: true });
			if (singlePrices.lifetime !== undefined) c.push({ name: 'lifetime', label: __('Lifetime', 'faq-and-answers'), short: __('one-time', 'faq-and-answers') });
			setCycles(c);
			setCycle(c.find(cc => cc.isDefault)?.name || c[0]?.name || '');
		} else {
			setCycles([]);
			setCycle('');
		}
	}, [product]);

	if (isLoading) {
		return <div className='bPlDashboardFeatureCompare bPlDashboardFeatureCompareLoading'>
			<div className='fcSpinner' />
			<p>{__('Loading feature comparison…', 'faq-and-answers')}</p>
		</div>;
	}

	if (!product?.id) return null;

	const visiblePlans = product?.plans?.filter(p => planNames.includes(p.name)) || [];
	const proPlan = visiblePlans.find(p => p.name !== 'free');

	const baseFeatures = visiblePlans[visiblePlans.length - 1]?.features || [];
	const features = baseFeatures.map(bf => {
		const presentIn = visiblePlans
			.filter(p => p.features.some(f => f.title === bf.title))
			.map(p => p.id);
		return { ...bf, plans: presentIn };
	});
	visiblePlans.forEach(p => {
		p.features.forEach(f => {
			if (!features.some(x => x.title === f.title)) {
				features.push({ ...f, plans: [p.id] });
			}
		});
	});

	const freePlan = visiblePlans.find(p => p.name === 'free');
	features.sort((a, b) => {
		const aInFree = freePlan ? a.plans?.includes(freePlan.id) : false;
		const bInFree = freePlan ? b.plans?.includes(freePlan.id) : false;
		if (aInFree === bInFree) return 0;
		return aInFree ? -1 : 1;
	});

	let annualSavingsPct = 0;
	const samplePricing = proPlan?.pricing?.find(p => parseInt(p.licenses) === 1);
	if (samplePricing?.monthly && samplePricing?.annual) {
		const full = parseFloat(samplePricing.monthly) * 12;
		const annual = parseFloat(samplePricing.annual);
		if (full > 0) annualSavingsPct = Math.round(((full - annual) / full) * 100);
	}

	const proOnlyCount = features.filter(f => f.plans.length === 1 && proPlan && f.plans[0] === proPlan.id).length;

	const q = query.trim().toLowerCase();
	const filteredFeatures = q ? features.filter(f => f.title.replace(/<[^>]+>/g, '').toLowerCase().includes(q)) : features;

	const hero = {
		eyebrow: heroProp?.eyebrow ?? __('Compare', 'faq-and-answers'),
		title: heroProp?.title ?? __('Free vs Pro at a glance', 'faq-and-answers'),
	};

	const ctaBanner = {
		title: ctaBannerProp?.title ?? __('Get more with Awesome FAQ Pro', 'faq-and-answers'),
		description: ctaBannerProp?.description ?? __('Upgrade to Pro and get every feature, future updates, and priority support — backed by a 14 days money-back guarantee.', 'faq-and-answers'),
		ctaLabel: ctaBannerProp?.ctaLabel ?? __('Get Pro now →', 'faq-and-answers'),
	};

	const currentCycle = cycles.find(c => c.name === cycle);

	return <div className='bPlDashboardFeatureCompare'>
		<header className='fcHero'>
			<span className='fcEyebrow'>{hero.eyebrow}</span>
			<h1>{hero.title}</h1>
			<p>
				{heroProp?.description
					? heroProp.description
					: <>{__('See what Awesome FAQ Pro adds to the free plugin.', 'faq-and-answers')}{' '}{createInterpolateElement(
						sprintf(
							/* translators: %d: Number of Pro-only features. */
							_n('<strong>%d</strong> feature is exclusive to Pro.', '<strong>%d</strong> features are exclusive to Pro.', proOnlyCount, 'faq-and-answers'),
							proOnlyCount
						),
						{ strong: <strong /> }
					)}</>
				}
			</p>
		</header>

		{cycles.length > 1 && <div className='fcCycleWrap'>
			<div className='fcCycle' role='tablist'>
				{cycles.map(c => (
					<button
						key={c.name}
						type='button'
						role='tab'
						aria-selected={c.name === cycle}
						className={c.name === cycle ? 'isActive' : ''}
						onClick={() => setCycle(c.name)}
					>
						{c.label}
						{c.name === 'annual' && annualSavingsPct > 0 && <span className='fcSave'>{sprintf(
							/* translators: %d: Annual savings percentage. */
							__('Save %d%%', 'faq-and-answers'),
							annualSavingsPct
						)}</span>}
					</button>
				))}
			</div>
		</div>}

		<div className='fcPlans'>
			{visiblePlans.map(plan => {
				const isFree = plan.name === 'free';
				const price = Array.isArray(plan.pricing) ? plan.pricing.find(p => parseInt(p.licenses) === 1)?.[cycle] : '0';
				const cycleText = currentCycle?.short || '';
				const freeDesc = planDescriptions?.free ?? __('Free forever — all the essentials to get started.', 'faq-and-answers');
				const proDesc = planDescriptions?.pro ?? __('Everything in Free, plus advanced features and priority support.', 'faq-and-answers');

				return <div key={plan.id} className={`fcPlan is${plan.name.charAt(0).toUpperCase() + plan.name.slice(1)}`}>
					<div className='fcPlanHead'>
						<div className='fcPlanTag'>{plan.title}</div>
						<h3>{plan.title}</h3>
						<p>{isFree ? freeDesc : proDesc}</p>
					</div>

					<div className='fcPlanPrice'>
						<span className='fcCurr'>$</span>
						<span className='fcAmt'>{isFree ? '0' : (price || '—')}</span>
						<span className='fcCyc'>
							{isFree
								? __('forever', 'faq-and-answers')
								: cycleText
							}
						</span>
					</div>

					{isFree
						? <div className='fcPlanCtaHave' aria-disabled='true'>
							{checkCircleIcon}
							{__('You Already Have It', 'faq-and-answers')}
						</div>
						: <Button
							className='fcPlanCta'
							{...checkoutLinkProps(product_id, plan.id, { licenses: 1, billing_cycle: cycle })}
						>
							{__('Get Pro →', 'faq-and-answers')}
						</Button>
					}
				</div>;
			})}
		</div>

		<div className='fcTableWrap'>
			<div className='fcTableHead'>
				<h2>{__('Feature breakdown', 'faq-and-answers')}</h2>

				<div className='fcSearchBox'>
					{searchIcon}
					<input
						type='text'
						placeholder={__('Filter features…', 'faq-and-answers')}
						value={query}
						onChange={e => setQuery(e.target.value)}
					/>
					{query && <button type='button' onClick={() => setQuery('')} aria-label={__('Clear filter', 'faq-and-answers')}>×</button>}
				</div>
			</div>

			<div className='fcTableScroll'>
				<table className='fcTable'>
					<thead>
						<tr>
							<th>{__('Feature', 'faq-and-answers')}</th>
							{visiblePlans.map(p => (
								<th key={p.id} className={p.name === 'free' ? 'isFreeCol' : 'isProCol'}>
									{p.name === 'free' ? __('Free', 'faq-and-answers') : __('Pro', 'faq-and-answers')}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{filteredFeatures.length === 0
							? <tr>
								<td colSpan={visiblePlans.length + 1} className='fcEmpty'>
									{__('No features match your search.', 'faq-and-answers')}
								</td>
							</tr>
							: filteredFeatures.map((feature, i) => {
								const isProOnly = proPlan && feature.plans.length === 1 && feature.plans[0] === proPlan.id;
								return <tr key={i} className={isProOnly ? 'isProOnly' : ''}>
									<td>
										{/* Feature names come from api.bplugins.com: rendered as React elements, never as raw HTML */}
										<SafeHTML html={feature.title} />
										{isProOnly && <span className='fcRowTag'>{__('Pro only', 'faq-and-answers')}</span>}
									</td>
									{visiblePlans.map(plan => {
										const has = feature.plans?.includes(plan.id);
										return <td key={plan.id} className={plan.name === 'free' ? 'isFreeCol' : 'isProCol'}>
											<span className={`fcCell ${has ? 'isCheck' : 'isCross'}`} aria-label={has ? __('Included', 'faq-and-answers') : __('Not included', 'faq-and-answers')}>
												{has ? checkCircleIcon : closeIcon}
											</span>
										</td>;
									})}
								</tr>;
							})
						}
					</tbody>
				</table>
			</div>
		</div>

		{proPlan && <section className='fcCtaBanner'>
			<div>
				<h2>{ctaBanner.title}</h2>
				<p>{ctaBanner.description}</p>
			</div>

			<Button
				className='fcPlanCta'
				{...checkoutLinkProps(product_id, proPlan.id, { licenses: 1, billing_cycle: cycle })}
			>
				{ctaBanner.ctaLabel}
			</Button>
		</section>}
	</div>;
};
export default FeatureCompare;
