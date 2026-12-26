import { cls } from '../../../utils/classNames';

const ContentSix = ({ attributes, setAttributes }) => {

    const { faqData = [] } = attributes;

    return (
        <div className={cls('content-wrapper')}>
            <div className={cls('faq-grid', 'content-Container')}>
                {faqData.map((item, idx) => (
                    <div key={idx}
                        className={cls('faq-item', 'faq-card')}
                        onClick={() => setAttributes({ activeItem: idx })}
                    >
                        <p className={cls('faq-number')}>{idx > 8 ? '' : 0}{idx + 1}</p>
                        <div>
                            <div className={cls('faq-question')}>
                                <h3 className={cls('faq-question-title')}>{item?.question}</h3>
                            </div>
                            <div className={cls('faq-answer')}>
                                <div className={cls('faq-answer-para')} dangerouslySetInnerHTML={{ __html: item?.answer }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default ContentSix;