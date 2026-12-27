import ThemeEight from '../ThemeEight';
import ThemeNine from '../ThemeNine';
import ThemeOne from '../ThemeOne';
import ThemeSeven from '../ThemeSeven';
import ThemeSix from '../ThemeSix';
import ThemeTwo from '../ThemeTwo';
import ThemeTwelve from '../ThemeTwelve';

export default function ThemeSwitch({ attributes, setAttributes, isFront }) {

    const { theme = "default" } = attributes;

    return <ThemeChange theme={theme} {...{ attributes, setAttributes, isFront }} />
}

/*
 * Only the themes that ship with this plugin. A theme value this switch does
 * not know (for example one saved by another version of the plugin) falls
 * back to the default layout instead of breaking the block.
 */
const ThemeChange = ({ theme, attributes, setAttributes, isFront }) => {
    switch (theme) {
        case 'themeNine':
            return <ThemeTwo {...{ attributes, setAttributes, isFront }} />;
        case 'themeOne':
            return <ThemeOne {...{ attributes, setAttributes, isFront }} />
        case 'themeTwo':
            return <ThemeSix {...{ attributes, setAttributes }} />
        case 'themeThree':
            return <ThemeNine {...{ attributes, setAttributes, isFront }} />;
        case 'themeFour':
            return <ThemeEight {...{ attributes, setAttributes, isFront }} />
        case 'themeThirteen':
            return <ThemeTwelve {...{ attributes, setAttributes, isFront }} />;

        default:
            return <ThemeSeven {...{ attributes, setAttributes, isFront }} />;

    }
}
