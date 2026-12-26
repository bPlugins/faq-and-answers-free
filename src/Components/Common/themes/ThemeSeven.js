import { safeSVG } from '../../../utils/functions';
import { useEffect, useRef, useState } from 'react';
import { slideDown, slideUp } from '../animation/animation';
import '../../../style.scss';
import { cls } from '../../../utils/classNames';
import { questionProps } from '../../../utils/questionProps';

const ThemeSeven = ({ attributes, setAttributes, isFront }) => {

    const { faqData = [], faqIcon = {} } = attributes || {};

    // Saved attributes: cleaned before they are injected.
    const open = safeSVG(faqIcon?.open);
    const close = safeSVG(faqIcon?.close);

    const [active, setActive] = useState(null);
    const refs = useRef([]);

    const toggleAccordion = (index) => {
        setActive(active === index ? null : index);
        setAttributes({ activeItem: index });
    };

    useEffect(() => {
        refs.current.forEach((el, i) => {
            if (!el) return;

            const isOpen = active === i;

            if (isOpen) {
                slideDown(el, 700);
            } else {
                slideUp(el, 700);
            }
        });
    }, [active]);

    return (
        <div className={cls('themeSevenWrapper', 'faq-container-style')}>
            {faqData.map((item, index) => {
                const isOpen = active === index;

                return (
                    <div key={index} className={cls('faq-item')}
                        onClick={() => setAttributes({ activeItem: index })}
                    >
                        <div
                            className={cls('faq-question', isOpen && 'active')}
                            onClick={() => toggleAccordion(index)}
                            {...questionProps(isFront, isOpen, () => toggleAccordion(index))}
                        >
                            <div className={cls('faq-icon')}>
                                {isOpen ? (
                                    <span
                                        className={cls('icon')}
                                        dangerouslySetInnerHTML={{ __html: open }}
                                    />
                                ) : (
                                    <span
                                        className={cls('icon')}
                                        dangerouslySetInnerHTML={{ __html: close }}
                                    />
                                )}
                            </div>
                            <div className={cls('faq-question-title')}>
                                {item?.question}
                            </div>
                        </div>

                        <div
                            className={cls('faq-answer')}
                            ref={(el) => (refs.current[index] = el)}
                            style={{ overflow: "hidden", height: 0 }}
                        >
                            <div className={cls('faq-answer-para')} dangerouslySetInnerHTML={{ __html: item?.answer }} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ThemeSeven;


