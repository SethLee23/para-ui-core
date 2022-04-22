import React, {ReactNode} from 'react';
import {
    createMuiTheme,
    ThemeProvider,
    ThemeOptions,
    Theme,
    StylesProvider,
    createGenerateClassName
} from '@material-ui/core/styles';
import GlobalContext, {GlobalContextProps, changeConfirmLocale} from '@para-ui/core/GlobalContext';
import {GetLanguage} from '@paraview/lib';
import {I18nData, i18nIntl} from "../GlobalContext/intl";
import '../Styles/index.scss';

interface Props extends GlobalContextProps {
    children: ReactNode;
    theme?: ThemeOptions;
    seed?: string;
    productionPrefix?: string;
    /***/
}

export const ParauiProvider = (props: Props) => {
    // 样式前缀
    const generateClassName = createGenerateClassName({
        seed: props.seed || "",
        productionPrefix: props.productionPrefix || 'paraui',
    });

    let theme: Theme;
    if (props.theme) // 外部覆盖主题样式
        theme = createMuiTheme({...props.theme});
    else
        theme = createMuiTheme({});

    /**
     * 国际化
     * @param defI18nData 默认组件语言
     * @param comName 组件名称
     * @param id 键值
     * */
    const intlFormat = (comName: string, defI18nData: I18nData) => (ops: string | { id: string }, params?: object) => {
        const lang = props.language || GetLanguage();
        const locale = props.locale || {};
        let i18nData = locale[lang] || {};
        i18nData = {
            [lang]: i18nData[comName] || {}
        }
        return i18nIntl({
            ops,
            i18nData,
            lang,
            params,
            defI18nData
        })
    }

    React.useEffect(() => {
        // Confirm 国际化
        const lang = props.language || GetLanguage();
        const locale = props.locale || {};
        let i18nData = locale[lang] || {};
        changeConfirmLocale?.(i18nData);

    }, [props.language, props.locale]);

    return (
        <StylesProvider generateClassName={generateClassName} injectFirst={true}>
            <ThemeProvider theme={theme}>
                <GlobalContext.Provider
                    value={
                        {
                            ...props,
                            language: props.language || GetLanguage(),
                            intlFormat
                        }
                    }
                >
                    {props.children}
                </GlobalContext.Provider>
            </ThemeProvider>
        </StylesProvider>
    )
}
export default ParauiProvider;
