import ThemeEight from '../ThemeEight';
import ThemeNine from '../ThemeNine';
import ThemeOne from '../ThemeOne';
import ThemeSeven from '../ThemeSeven';
import ThemeSix from '../ThemeSix';
import ThemeTwo from '../ThemeTwo';
import ThemeTwelve from '../ThemeTwelve';

export default function ThemeSwitch({ attributes, setAttributes }) {

    const { theme = "default" } = attributes;

    return <ThemeChange theme={theme} {...{ attributes, setAttributes }} />
}

/*
 * Only the themes that ship with this plugin. A theme value this switch does
 * not know (for example one saved by another version of the plugin) falls
 * back to the default layout instead of breaking the block.
 */
const ThemeChange = ({ theme, attributes, setAttributes }) => {
    switch (theme) {
        case 'themeNine':
            return <ThemeTwo {...{ attributes, setAttributes, }} />;
        case 'themeOne':
            return <ThemeOne {...{ attributes, setAttributes }} />
        case 'themeTwo':
            return <ThemeSix {...{ attributes, setAttributes }} />
        case 'themeThree':
            return <ThemeNine {...{ attributes, setAttributes }} />;
        case 'themeFour':
            return <ThemeEight {...{ attributes, setAttributes }}/>
        case 'themeThirteen':
            return <ThemeTwelve {...{ attributes, setAttributes, }} />;

        default:
            return <ThemeSeven {...{ attributes, setAttributes }} />;

    }
}
