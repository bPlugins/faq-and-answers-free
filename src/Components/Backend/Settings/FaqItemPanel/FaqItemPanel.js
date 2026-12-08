import { TextareaControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { updateData } from '../../../../../../bpl-tools/utils/functions';
// Direct paths, not the bpl-tools/Components barrel — see the note in Style.js.
import { InlineMediaUpload } from '../../../../../../bpl-tools/Components/MediaControl/MediaControl';
import Notice from '../../../../../../bpl-tools/Components/Notice';
import { sampleImage } from '../../../../utils/sampleImage';


const FaqItemPanel = ({ attributes, setAttributes, index }) => {

    const { faqData = [], theme = '' } = attributes || {};

    const { categories, question, answer, image } = faqData[index] || {};

    return (
        <div>
            {
                ['default', 'themeOne', 'themeThirteen', 'themeNine', 'themeTwo', 'themeThree', 'themeFour'].includes(theme)
                    ? null
                    : (
                        <TextControl
                            __nextHasNoMarginBottom={true}
                            label={__('Category', 'faq-and-answers')}
                            value={categories}
                            onChange={(v) =>
                                setAttributes({
                                    faqData: updateData(faqData, v, index, 'categories'),
                                })
                            }
                        />
                    )
            }
            {
                ['default', 'themeOne','themeThirteen', 'themeNine', 'themeTwo', 'themeThree'].includes(theme)
                    ? null : (<>
                        <InlineMediaUpload
                            label={__('Image', 'faq-and-answers')}
                            className="m20"
                            value={sampleImage(image)}

                            onChange={(v) => {
                                setAttributes({
                                    faqData: updateData(faqData, v, index, 'image')
                                })
                            }}
                        />
                    </>)
            }

            <TextControl
                __nextHasNoMarginBottom={true}
                label={__('Question', 'faq-and-answers')}
                value={question}
                onChange={(v) => setAttributes({
                    faqData: updateData(faqData, v, index, 'question')
                })}

            />
            <Notice status='info' isIcon={true} className='mb20 mt10'>
                {__('A Classic Editor for answers is available in Awesome FAQ Pro, a separate plugin.', 'faq-and-answers')}
            </Notice>

            <TextareaControl
                __nextHasNoMarginBottom={true}
                label={__('Answer', 'faq-and-answers')}
                className='mb20'
                value={answer}
                onChange={(v) => setAttributes({
                    faqData: updateData(faqData, v, index, 'answer')
                })}

            />


        </div>
    );
};

export default FaqItemPanel;