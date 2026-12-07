import { safeSVG } from '../../../utils/functions';
import { useEffect, useRef, useState } from 'react';
import { slideDown, slideUp } from '../animation/animation';
import '../../../style.scss';

const ThemeSeven = ({ attributes, setAttributes }) => {

    const { faqData = [], faqIcon = {} } = attributes || {};

    // Saved attributes: cleaned before they are injected.
    const open = safeSVG(faqIcon?.open);
    const close = safeSVG(faqIcon?.close);

    const [active, setActive] = useState(null);
    const [closedIndexes, setClosedIndexes] = useState([]);
    const refs = useRef([]);

    const toggleAccordion = (index) => {
        if (attributes?.openByDefault) {
            setClosedIndexes(prev =>
                prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
            );
        } else {
            setActive(active === index ? null : index);
        }
        setAttributes({ activeItem: index });
    };

    useEffect(() => {
        refs.current.forEach((el, i) => {
            if (!el) return;

            const isOpen = attributes?.openByDefault
                ? !closedIndexes.includes(i)
                : active === i;

            if (isOpen) {
                slideDown(el, 700);
            } else {
                slideUp(el, 700);
            }
        });
    }, [active, closedIndexes, attributes?.openByDefault]);

    return (
        <div className="themeSevenWrapper faq-container-style">
            {faqData.map((item, index) => {
                const isOpen = attributes?.openByDefault
                    ? !closedIndexes.includes(index)
                    : active === index;

                return (
                    <div key={index} className="faq-item"
                        onClick={() => setAttributes({ activeItem: index })}
                    >
                        <div
                            className={`faq-question ${isOpen ? "active" : ""}`}
                            onClick={() => toggleAccordion(index)}
                        >
                            <div className="faq-icon">
                                {isOpen ? (
                                    <span
                                        className="icon"
                                        dangerouslySetInnerHTML={{ __html: open }}
                                    />
                                ) : (
                                    <span
                                        className="icon"
                                        dangerouslySetInnerHTML={{ __html: close }}
                                    />
                                )}
                            </div>
                            <div className="faq-question-title">
                                {item?.question}
                            </div>
                        </div>

                        <div
                            className="faq-answer"
                            ref={(el) => (refs.current[index] = el)}
                            style={{ overflow: "hidden", height: (attributes?.openByDefault ? 'auto' : 0) }}
                        >
                            <div className="faq-answer-para" dangerouslySetInnerHTML={{ __html: item?.answer }} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ThemeSeven;


