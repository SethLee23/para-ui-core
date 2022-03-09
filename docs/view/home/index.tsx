import React, {FunctionComponent} from 'react';
import {useHistory} from 'react-router-dom'
import {useFormatMessage} from 'react-intl-hooks';
import {languages} from '../../locale/index'
import Global from '../../context/global'
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter';
import './index.scss';
import {materialDark, materialLight} from "react-syntax-highlighter/dist/esm/styles/prism";

interface Props {

}

const Home: FunctionComponent = (props: Props) => {
    const history = useHistory();
    // 引用全局共享数据context
    const {setLocale, locales, locale, Message, Confirm} = React.useContext(Global);
    const intl = useFormatMessage();

    const changeLang = async (locale: languages) => {
        const ok = await Confirm.info({content: '是否切换语言?'});
        if (!ok) return;
        // 通过context切换语言
        setLocale(locale);
        Message.info(locale);
    }

    const toPara = () => {
        history.push('/para');
    }

    const openNpm = () => {
        window.open(`https://www.npmjs.com/package/${window.ParaWeb.name}`);
    }

    return (
        <div className={'home'}>
            <h1>ParaUI of React</h1>
            <p>基于 MUI 和 RC 的 React UI 组件库，派拉前端研发部提供技术支持。</p>
            <h2>兼容环境</h2>
            <table>
                <thead>
                <tr>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png"
                            alt="IE / Edge" width="24px" height="24px"/></a><br/>IE / Edge
                    </th>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png"
                            alt="Firefox" width="24px" height="24px"/></a><br/>Firefox
                    </th>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png"
                            alt="Chrome" width="24px" height="24px"/></a><br/>Chrome
                    </th>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png"
                            alt="Safari" width="24px" height="24px"/></a><br/>Safari
                    </th>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/opera/opera_48x48.png"
                            alt="Opera" width="24px" height="24px"/></a><br/>Opera
                    </th>
                    <th><a href="http://godban.github.io/browsers-support-badges/">
                        <img
                            src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/electron/electron_48x48.png"
                            alt="Electron" width="24px" height="24px"/></a><br/>Electron
                    </th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>IE11, Edge</td>
                    <td>last 2 versions</td>
                    <td>last 2 versions</td>
                    <td>last 2 versions</td>
                    <td>last 2 versions</td>
                    <td>last 2 versions</td>
                </tr>
                </tbody>
            </table>
            <h2>版本</h2>
            <div>
                <span style={{verticalAlign: 'middle'}}>稳定版：</span>
                <img className={'npm-version'}
                     src={`https://img.shields.io/npm/v/${window.ParaWeb.name}.svg?style=flat`} onClick={openNpm}></img>
            </div>
            <h2>安装</h2>
            <p>使用 npm 或 yarn 安装</p>
            <SyntaxHighlighter language="tsx" style={materialDark} wrapLines wrapLongLines>
                npm install @para-ui/core --save
            </SyntaxHighlighter>
            <SyntaxHighlighter language="tsx" style={materialDark} wrapLines wrapLongLines>
                yarn add @para-ui/core
            </SyntaxHighlighter>
        </div>
    );
};

export default Home;
