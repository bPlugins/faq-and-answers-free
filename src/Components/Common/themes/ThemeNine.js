import { safeSVG } from '../../../utils/functions';
import { useState } from 'react';
import { cls } from '../../../utils/classNames';
import { questionProps } from '../../../utils/questionProps';


const ThemeNine = ({ attributes, setAttributes, isFront }) => {

    const { faqData = [], faqIcon = {} } = attributes || {};
    // Saved attributes: cleaned before they are injected.
    const open = safeSVG(faqIcon?.open);
    const close = safeSVG(faqIcon?.close);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleClick = (i) => {
        setActiveIndex(i);
        setAttributes({ activeItem: i });
    }

    return (
        <div className={cls('ThemeNineWrapper', 'faq-container-style')}>
            <div className={cls('faq-container')}>
                {faqData.map((faq, i) => (
                    <div
                        key={i}
                        className={cls('faq-item', activeIndex === i && 'active')}
                        onClick={() => handleClick(i)}
                    >
                        <div className={cls('faq-question')} {...questionProps(isFront, activeIndex === i, () => handleClick(i))}>
                            <div className={cls('faq-icon')}>
                                {activeIndex === i ? <span
                                    className={cls('icon')}
                                    dangerouslySetInnerHTML={{ __html: open }}
                                /> : <span
                                    className={cls('icon')}
                                    dangerouslySetInnerHTML={{ __html: close }}
                                />}
                            </div>

                            <div className={cls('faq-question-title')}>
                                {faq?.question}
                            </div>
                        </div>

                        <div className={cls('faq-answer')}>
                            <div className={cls('faq-answer-para')} dangerouslySetInnerHTML={{ __html: faq?.answer }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ThemeNine;
