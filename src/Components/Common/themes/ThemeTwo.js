import { useEffect, useRef, useState } from 'react';
import '../../../style.scss';
import { slideDown, slideUp } from '../animation/animation';


export default function TimelineAccordion01({ attributes, setAttributes }) {

    const { faqData = [] } = attributes || {};

    const [openIndex, setOpenIndex] = useState(null);
    const [closedIndexes, setClosedIndexes] = useState([]);

    const refs = useRef([]);

    const toggleFAQ = (index) => {
        if (attributes?.openByDefault) {
            setClosedIndexes(prev =>
                prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
            );
        } else {
            setOpenIndex(openIndex === index ? null : index);
        }
        setAttributes({ activeItem: index });
    };

    useEffect(() => {
        refs.current.forEach((el, i) => {
            if (!el) return;

            const isOpen = attributes?.openByDefault
                ? !closedIndexes.includes(i)
                : openIndex === i;

            if (isOpen) {
                slideDown(el, 700);
            } else {
                slideUp(el, 700);
            }
        });
    }, [openIndex, closedIndexes, attributes?.openByDefault]);

    return (
        <div className='themeTwoWrapper faq-container-style'>
            <div className="timeline-wrapper">

                <div className="timeline">
                    {faqData.map((event, index) => {
                        const isOpen = attributes?.openByDefault
                            ? !closedIndexes.includes(index)
                            : openIndex === index;

                        return (
                            <div key={index} className="timeline-item">
                                <div className="timeline-icon">
                                    {index + 1}
                                </div>

                                <div className="timeline-card">
                                    <div
                                        className={`timeline-header faq-question ${isOpen ? "active" : ""}`}
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <div className="faq-question-title timeline-heading">{event?.question}</div>
                                    </div>

                                    <div
                                        className={`timeline-content faq-answer ${isOpen ? 'show' : ''}`}
                                        ref={(el) => (refs.current[index] = el)}
                                        style={{ overflow: "hidden", height: (attributes?.openByDefault ? 'auto' : 0) }}
                                    >
                                        <div className="faq-answer-para" dangerouslySetInnerHTML={{ __html: event?.answer }} />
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
