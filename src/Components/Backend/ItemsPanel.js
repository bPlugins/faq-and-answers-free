/**
 * The list of FAQ items in the block settings: one panel per item, with
 * Add New, Duplicate, Remove and drag to reorder.
 *
 * The plugin's own copy of bpl-tools/Components/ItemsPanel, without the
 * pass-through prop the shared one carries for premium plugins. Same
 * props otherwise; the drag-to-reorder list is the shared Sortable.
 *
 * @props value, onChange, attributes, setAttributes, clientId, arrKey,
 *        newItem, ItemSettings, itemLabel, activeIndex, setActiveIndex,
 *        design ('single' | 'all'), title, minItem, handleCopy, handleDelete,
 *        handleAdd
 */
import { Button, Dashicon, Flex, PanelBody, PanelRow } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import { copyIcon } from '../../../../bpl-tools/utils/icons';
import Sortable from '../../../../bpl-tools/Components/ItemsPanel/Sortable';

const ItemsPanel = (properties) => {
	const { value, onChange, attributes, setAttributes, clientId, arrKey, newItem, ItemSettings, itemLabel = __('Item', 'faq-and-answers'), activeIndex, setActiveIndex, design = 'single', title = '', minItem = 1, handleCopy, handleDelete, handleAdd, ...restProps } = properties;
	const items = attributes ? attributes[arrKey] : value;
	const addNewItem = () => {
		const newValue = [...items, newItem];
		if (typeof handleAdd === 'function') {
			handleAdd(newValue);
			return;
		}
		attributes ? setAttributes({ [arrKey]: newValue }) : onChange(newValue);

		setActiveIndex && setActiveIndex(items.length);
	};

	const duplicateItem = (e, index) => {
		e.preventDefault();
		if (typeof handleCopy === 'function') {
			handleCopy(index);
			return;
		}

		const newValue = [...items.slice(0, index), { ...items[index] }, ...items.slice(index)];

		attributes ? setAttributes({ [arrKey]: newValue }) : onChange(newValue);

		setActiveIndex && setActiveIndex(index + 1);
	}

	const removeItem = (e, index) => {
		e.preventDefault();
		if (typeof handleDelete === 'function') {
			handleDelete(index);
			return;
		}

		const newValue = [...items.slice(0, index), ...items.slice(index + 1)];

		attributes ? setAttributes({ [arrKey]: newValue }) : onChange(newValue);

		setActiveIndex && setActiveIndex(0 === index ? 0 : index - 1);
	}

	const props = { value, onChange, attributes, setAttributes, clientId, arrKey, ItemSettings, removeItem, duplicateItem, itemLabel, activeIndex, setActiveIndex, title, minItem, ...restProps }

	const itemProps = { value, onChange, attributes, setAttributes, clientId, arrKey, setActiveIndex }

	return <>
		{'single' === design && undefined !== activeIndex && <>
			<h3 className='bplItemTitle'>{sprintf(/* translators: 1: Item label, e.g. Card. 2: Item number. */ __('%1$s %2$d:', 'faq-and-answers'), itemLabel, activeIndex + 1)}</h3>

			<ItemSettings {...itemProps} index={activeIndex} />

			<ItemAction items={items} index={activeIndex} duplicateItem={duplicateItem} removeItem={removeItem} />
		</>}

		{'all' === design && items.map((item, index) => {
			return <PanelBody key={index} className='bPlPanelBody itemPanelBody' title={sprintf(/* translators: 1: Item label, e.g. Card. 2: Item number. */ __('%1$s %2$d:', 'faq-and-answers'), itemLabel, index + 1)} initialOpen={activeIndex ? activeIndex === index ? true : false : 0 !== index ? false : true}>
				<ItemSettings {...itemProps} index={index} />

				<ItemAction items={items} index={index} duplicateItem={duplicateItem} removeItem={removeItem} />
			</PanelBody>
		})}

		{'sortable' === design && <Sortable {...props} />}

		<Flex justify='center' className='addItem afaq-mt15'>
			<Button variant='primary' label={sprintf( /* translators: %s: Item label, e.g. Slide. */ __('Add New %s', 'faq-and-answers'), itemLabel)} onClick={addNewItem}>
				<Dashicon icon='plus' />
				{sprintf( /* translators: %s: Item label, e.g. Slide. */ __('Add New %s', 'faq-and-answers'), itemLabel)}
			</Button>
		</Flex>
	</>
};
export default ItemsPanel;

const ItemAction = ({ items, index, duplicateItem, removeItem }) => <PanelRow className='itemAction afaq-mt20 afaq-mb15'>
	<Button className='duplicateItem' label={__('Duplicate', 'faq-and-answers')} onClick={e => duplicateItem(e, index)}>
		{copyIcon}{__('Duplicate', 'faq-and-answers')}
	</Button>

	{1 < items?.length && <Button className='removeItem' label={__('Remove', 'faq-and-answers')} onClick={e => removeItem(e, index)}>
		<Dashicon icon='no' />
		{__('Remove', 'faq-and-answers')}
	</Button>}
</PanelRow>