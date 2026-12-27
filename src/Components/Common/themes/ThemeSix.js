import ContentSix from '../Section/ContentSix';
import { cls } from '../../../utils/classNames';

const ThemeSix = ({ attributes, setAttributes }) => {
    return (
        <div className={cls('ThemeSixWrapper', 'faq-container-style')}>
            <ContentSix
                attributes={attributes}
                setAttributes={setAttributes}
            />
        </div>
    );
};

export default ThemeSix;