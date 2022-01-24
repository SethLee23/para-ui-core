import React, {ReactNode} from 'react';
import {
    createMuiTheme,
    ThemeProvider,
    ThemeOptions,
    Theme,
    StylesProvider,
    createGenerateClassName
} from '@material-ui/core/styles';
import '../Styles/index.scss';
// @ts-ignore
// import GlobalContext from '@para-ui/core/GlobalContext';
interface Props {
    locale?: string;
    children: ReactNode;
    theme?: ThemeOptions;
    seed?: string;
    productionPrefix?: string;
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
    return (
        <StylesProvider generateClassName={generateClassName} injectFirst={true}>
            <ThemeProvider theme={theme}>
                {props.children}
                {/*<GlobalContext.Provider*/}
                {/*    value={{}}*/}
                {/*>*/}
                {/*    {props.children}*/}
                {/*</GlobalContext.Provider>*/}
            </ThemeProvider>
        </StylesProvider>
    )
}
export default ParauiProvider;
