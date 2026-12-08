import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
/*
 * Imported one component at a time rather than from bpl-tools/Components.
 *
 * That barrel re-exports all 37 shared components, and one of them —
 * CustomCodeEditor — pulls in react-ace plus seven ace-builds modules. Its own
 * ace imports are bare side-effect imports and the package does not declare
 * "sideEffects": false, so webpack cannot shake them out: importing Label from
 * the barrel put 1.2 MB of code editor this block never renders into
 * build/index.js.
 *
 * Components/style.scss comes along on the next line because the barrel used to
 * be what loaded it. Background, BButtonGroup, Label and the rest have no
 * stylesheet of their own and read every inspector rule — .bPlPanelBody,
 * .bPlBtnGroup, .bPlLabel, .addItem — from that one shared file.
 */
import '../../../../../../bpl-tools/Components/style.scss';
import Background from '../../../../../../bpl-tools/Components/Background/Background';
import BButtonGroup from '../../../../../../bpl-tools/Components/BButtonGroup/BButtonGroup';
import BoxControl from '../../../../../../bpl-tools/Components/BoxControl/BoxControl';
import { ColorControl } from '../../../../../../bpl-tools/Components/ColorControl/ColorControl';
import Device from '../../../../../../bpl-tools/Components/Device/Device';
import Label from '../../../../../../bpl-tools/Components/Label/Label';
import Typography from '../../../../../../bpl-tools/Components/Typography/Typography';
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import { BorderControl } from '../../../../../../bpl-tools/Components/Deprecated';

const Style = ({ attributes, setAttributes, device }) => {

  const { column = {}, Styles = {}, theme = '', faqOptions = {} } = attributes || {};
  const { heading = {}, content = {}, container = {} } = Styles || {};
  const { title = {}, subTitle = {}, button = {} } = heading || {};
  const { question = {}, answer = {}, icon = {}, categoryTitle = {} } = content || {};
  const { displayHeader, displayHeadingTitle, displayHeadingDescription, displayFaqTitle } = faqOptions || {};



  return (
    <>
      {
        ['default', 'themeOne','themeThirteen','themeNine', 'themeThree', 'themeFour'].includes(theme) ? null : (<PanelBody className='bPlPanelBody' title={__('Layout Design', 'faq-and-answers')} initialOpen={false}>
          <PanelRow><Label className=''>{__('Column', 'faq-and-answers')}</Label> <Device /> </PanelRow>
          <RangeControl
            min={1}
            max={12}
            value={column?.[device]}
            onChange={v => setAttributes({ column: updateData(column, v, device) })}
          />

          <UnitControl
            label={__("Row Gap", "faq-and-answers")}
            value={column?.gapX}
            onChange={(v) => setAttributes({
              column: updateData(column, v, 'gapX')
            })}
          />

          <UnitControl
            label={__("Column Gap", "faq-and-answers")}
            value={column?.gapY}
            onChange={(v) => setAttributes({
              column: updateData(column, v, 'gapY')
            })}
          />

        </PanelBody>)
      }
      {
        ['default', 'themeOne','themeThirteen','themeThree','themeNine', 'themeFour'].includes(theme) ? null : <PanelBody className='bPlPanelBody' title={theme === 'themeTwo' ? __('Card Style', 'faq-and-answers') : __('Container Style', 'faq-and-answers')} initialOpen={false}>
          <Background
            label={__('Background', 'faq-and-answers')}
            value={container?.background}
            onChange={(v) => setAttributes({
              Styles: updateData(Styles, v, 'container', 'background')
            })}
          />
          <BoxControl
            label={__('Padding', 'faq-and-answers')}
            values={container?.padding?.[device]}
            onChange={(v) => setAttributes({
              Styles: updateData(Styles, v, 'container', 'padding', device)
            })}
          />
          <BorderControl
            label={__('Border', 'faq-and-answers')}
            value={container?.border}
            onChange={(v) => setAttributes({
              Styles: updateData(Styles, v, 'container', 'border')
            })}
          />
        </PanelBody>
      }

      {
        displayHeader === true ? ['default','themeThirteen', 'themeNine', 'themeOne', 'themeThree', 'themeFour', 'themeThree'].includes(theme) ? null : (<PanelBody className='bPlPanelBody' title={theme === 'themeTwo' ? __('Number Style', 'faq-and-answers') : __('Header Style', 'faq-and-answers')} initialOpen={false}>
          {
            ['themeTwo'].includes(theme) ? null : (
              <Background
                label={__('Background', 'faq-and-answers')}
                value={heading?.bg}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'heading', 'bg')
                })}
              />
            )
          }

          {
            displayHeadingTitle === true && <>
              <hr />
              <Typography
                label={theme === 'themeTwo' ? __('Number Typography', 'faq-and-answers') : __('Title Typography', 'faq-and-answers')}
                value={title?.typo || {}}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'heading', 'title', 'typo')
                })}
              />
              <ColorControl
                label={theme === 'themeTwo' ? __('Number Color', 'faq-and-answers') : __('Title Color', 'faq-and-answers')}
                value={title?.colors?.color}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'heading', 'title', 'colors', 'color')
                })}
              />
              {
                ['themeTwo'].includes(theme) ? null : (<>
                  <BButtonGroup
                    className="mt10"
                    label={__('Title  Align', 'faq-and-answers')}
                    options={[
                      { label: __('Left', 'faq-and-answers'), value: 'left' },
                      { label: __('Center', 'faq-and-answers'), value: 'center' },
                      { label: __('Right', 'faq-and-answers'), value: 'right' },
                    ]}
                    value={title?.textAlign}
                    onChange={(v) =>
                      setAttributes({
                        Styles: updateData(Styles, v, 'heading', 'title', 'textAlign')
                      })
                    }
                    activeBg="#007cba"
                    inactiveColor="#555"
                    activeColor="#fff"
                    borderRadius="4px"
                    paddingX="12px"
                    paddingY="6px"
                    fontSize="13px"
                    fontWeight={500}
                  />
                </>)
              }


            </>
          }

          {
            ['themeTwo'].includes(theme) ? null : (<>
              {
                displayHeadingDescription === true && <>
                  <hr />
                  <Typography
                    label={__('Subtitle Typography', 'faq-and-answers')}
                    value={subTitle?.typo || {}}
                    onChange={(v) => setAttributes({
                      Styles: updateData(Styles, v, 'heading', 'subTitle', 'typo')
                    })}
                  />
                  <ColorControl
                    label={__('Subtitle Color', 'faq-and-answers')}
                    value={subTitle?.colors?.color}
                    onChange={(v) => setAttributes({
                      Styles: updateData(Styles, v, 'heading', 'subTitle', 'colors', 'color')
                    })}
                  />
                  <BButtonGroup
                    className="mt10"
                    label={__('subTitle  Align', 'faq-and-answers')}
                    options={[
                      { label: __('Left', 'faq-and-answers'), value: 'left' },
                      { label: __('Center', 'faq-and-answers'), value: 'center' },
                      { label: __('Right', 'faq-and-answers'), value: 'right' },
                    ]}
                    value={subTitle?.textAlign}
                    onChange={(v) =>
                      setAttributes({
                        Styles: updateData(Styles, v, 'heading', 'subTitle', 'textAlign')
                      })
                    }
                    activeBg="#007cba"
                    inactiveColor="#555"
                    activeColor="#fff"
                    borderRadius="4px"
                    paddingX="12px"
                    paddingY="6px"
                    fontSize="13px"
                    fontWeight={500}
                  />
                </>
              }

            </>)
          }


        </PanelBody>) : null
      }

      {
        ['default','themeThirteen','themeOne', 'themeNine', 'themeThree', 'themeFour', 'themeTwo'].includes(theme) ? null : <PanelBody className='bPlPanelBody' title={__('Category Style', 'faq-and-answers')} initialOpen={false}>
          <>
            {
              (<>
                <Typography
                  label={__('Button Typography', 'faq-and-answers')}
                  value={button?.typo || {}}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'heading', 'button', 'typo')
                  })}
                />
                <ColorControl
                  label={__('Button Color', 'faq-and-answers')}
                  value={button?.colors?.color}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'heading', 'button', 'colors', 'color')
                  })}
                />
                <Background
                  label={__('button Background', 'faq-and-answers')}
                  value={button?.background}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'heading', 'button', 'background')
                  })}
                />
                <BoxControl
                  label={__('Button Padding', 'faq-and-answers')}
                  values={button?.padding?.[device]}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'heading', 'button', 'padding', device)
                  })}
                />
                <BorderControl
                  label={__('Button Border', 'faq-and-answers')}
                  value={button?.border}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'heading', 'button', 'border')
                  })}
                />
                <hr />
              </>)
            }
            {

              displayFaqTitle === true && (<>
                <Typography
                  label={__('Category Title Typography', 'faq-and-answers')}
                  value={categoryTitle?.typo || {}}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'content', 'categoryTitle', 'typo')
                  })}
                />
                <ColorControl
                  label={__('Category Title Color', 'faq-and-answers')}
                  value={categoryTitle?.colors?.color}
                  onChange={(v) => setAttributes({
                    Styles: updateData(Styles, v, 'content', 'categoryTitle', 'colors', 'color')
                  })}
                />
              </>)
            }

          </>
        </PanelBody>
      }

      <PanelBody className='bPlPanelBody' title={__('Question Style', 'faq-and-answers')} initialOpen={false}>
        <Typography
          label={__('Typography', 'faq-and-answers')}
          value={question?.typo || {}}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'question', 'typo')
          })}
        />
        <ColorControl
          label={__('Color', 'faq-and-answers')}
          value={question?.colors?.color}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'question', 'colors', 'color')
          })}
        />
        {
          ['themeTwo'].includes(theme) ? null : (
            <>
              <Background
                label={__('Background', 'faq-and-answers')}
                value={question?.background}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'question', 'background')
                })}
              />
            </>
          )
        }
        <PanelRow><Label>{__('Padding', 'faq-and-answers')}</Label> <Device /> </PanelRow>
        <BoxControl
          values={question?.padding?.[device]}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'question', 'padding', device)
          })}
        />
      </PanelBody>


      <PanelBody className='bPlPanelBody' title={__('Answer Style', 'faq-and-answers')} initialOpen={false}>
        <Typography
          label={__('Typography', 'faq-and-answers')}
          value={answer?.typo || {}}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'answer', 'typo')
          })}
        />
        <ColorControl
          label={__('Color', 'faq-and-answers')}
          value={answer?.colors?.color}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'answer', 'colors', 'color')
          })}
        />
        {
          ['themeTwo'].includes(theme) ? null : (
            <>
              <Background
                label={__('Background', 'faq-and-answers')}
                value={answer?.background}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'answer', 'background')
                })}
              />
            </>
          )
        }
        <PanelRow><Label>{__('Padding', 'faq-and-answers')}</Label> <Device /> </PanelRow>
        <BoxControl
          values={answer?.padding?.[device]}
          onChange={(v) => setAttributes({
            Styles: updateData(Styles, v, 'content', 'answer', 'padding', device)
          })}
        />
      </PanelBody>


      {
        ['themeTwo'].includes(theme) ? null : (
          <>
            <PanelBody className='bPlPanelBody' title={__('Icon Style', 'faq-and-answers')} initialOpen={false}>

              <PanelRow><Label>{__('Size', 'faq-and-answers')}</Label> <Device /> </PanelRow>
              <UnitControl
                value={icon?.size?.[device]}
                onChange={v => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'icon', 'size', device)
                })}
              />

              <ColorControl
                label={__('Color', 'faq-and-answers')}
                value={icon?.colors?.color}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'icon', 'colors', 'color')
                })}
              />
              <Background
                label={__('Background', 'faq-and-answers')}
                value={icon?.background}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'icon', 'background')
                })}
              />
              {
                ['themeNine'].includes(theme) ? null : <>
                  <PanelRow><Label>{__('Padding', 'faq-and-answers')}</Label> <Device /> </PanelRow>
                  <BoxControl
                    values={icon?.padding?.[device]}
                    onChange={(v) => setAttributes({
                      Styles: updateData(Styles, v, 'content', 'icon', 'padding', device)
                    })}
                  />

                </>
              }
              <BorderControl
                label={__('Border', 'faq-and-answers')}
                value={icon?.border}
                onChange={(v) => setAttributes({
                  Styles: updateData(Styles, v, 'content', 'icon', 'border')
                })}
              />

            </PanelBody>
          </>
        )
      }

    </>
  )
}

export default Style