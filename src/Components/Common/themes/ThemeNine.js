import { safeSVG } from '../../../utils/functions';
import { useState } from 'react';


const ThemeNine = ({ attributes, setAttributes }) => {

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
        <div className="ThemeNineWrapper faq-container-style">
            <div className="faq-container">
                {faqData.map((faq, i) => (
                    <div
                        key={i}
                        className={`faq-item ${activeIndex === i ? "active" : ""}`}
                        onClick={() => handleClick(i)}
                    >
                        <div className="faq-question">
                            <div className="faq-icon">
                                {activeIndex === i ? <span
                                    className="icon"
                                    dangerouslySetInnerHTML={{ __html: open }}
                                /> : <span
                                    className="icon"
                                    dangerouslySetInnerHTML={{ __html: close }}
                                />}
                            </div>

                            <div className="faq-question-title">
                                {faq?.question}
                            </div>
                        </div>

                        <div className="faq-answer">
                            <div className="faq-answer-para" dangerouslySetInnerHTML={{ __html: faq?.answer }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ThemeNine;
