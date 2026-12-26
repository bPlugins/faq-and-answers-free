import { useEffect, useRef, useState } from 'react';
import '../../../style.scss';
import { slideDown, slideUp } from '../animation/animation';
import { cls } from '../../../utils/classNames';
import { questionProps } from '../../../utils/questionProps';


export default function TimelineAccordion01({ attributes, setAttributes, isFront }) {

    const { faqData = [] } = attributes || {};

    const [openIndex, setOpenIndex] = useState(null);

    const refs = useRef([]);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
        setAttributes({ activeItem: index });
    };

    useEffect(() => {
        refs.current.forEach((el, i) => {
            if (!el) return;

            const isOpen = openIndex === i;

            if (isOpen) {
                slideDown(el, 700);
            } else {
                slideUp(el, 700);
            }
        });
    }, [openIndex]);

    return (
        <div className={cls('themeTwoWrapper', 'faq-container-style')}>
            <div className={cls('timeline-wrapper')}>

                <div className={cls('timeline')}>
                    {faqData.map((event, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div key={index} className={cls('timeline-item')}>
                                <div className={cls('timeline-icon')}>
                                    {index + 1}
                                </div>

                                <div className={cls('timeline-card')}>
                                    <div
                                        className={cls('timeline-header', 'faq-question', isOpen && 'active')}
                                        onClick={() => toggleFAQ(index)}
                                        {...questionProps(isFront, isOpen, () => toggleFAQ(index))}
                                    >
                                        <div className={cls('faq-question-title', 'timeline-heading')}>{event?.question}</div>
                                    </div>

                                    <div
                                        className={cls('timeline-content', 'faq-answer', isOpen && 'show')}
                                        ref={(el) => (refs.current[index] = el)}
                                        style={{ overflow: "hidden", height: 0 }}
                                    >
                                        <div className={cls('faq-answer-para')} dangerouslySetInnerHTML={{ __html: event?.answer }} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
