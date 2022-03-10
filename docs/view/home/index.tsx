import React, {FunctionComponent} from 'react';
import {useHistory} from 'react-router-dom'
import {useFormatMessage} from 'react-intl-hooks';
import {languages} from '../../locale/index'
import Global from '../../context/global'
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter';
import './index.scss';
import {materialDark} from "react-syntax-highlighter/dist/esm/styles/prism";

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
            <p>ParaUI 是一套 React 组件库，为中后台产品而生。致力于创造出贴心的交互设计，同时为开发者提供了友好的开发体验。</p>
            <p>团队：前端研发部提供技术支持</p>
            <h2>设计原则</h2>
            <ol>
                <li>定制</li>
                <li>反馈</li>
                <li>效率</li>
                <li>可控</li>
            </ol>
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
            <p>对于 IE 系列浏览器，需要提供相应的 Polyfill 支持，建议使用 <a href="https://babeljs.io/docs/en/babel-preset-env"
                                                       target='_blank'>@babel/preset-env</a> 来解决浏览器兼容问题。</p>
            <p>不推荐在移动端使用</p>
            <h2>版本</h2>
            <div>
                <span style={{verticalAlign: 'middle'}}>稳定版：</span>
                <img style={{verticalAlign: 'middle', cursor: 'pointer'}}
                     src={`https://img.shields.io/npm/v/${window.ParaWeb.name}.svg?style=flat`} onClick={openNpm}></img>
            </div>
            <h2>安装</h2>
            <p>使用 npm 或 yarn 安装</p>
            <SyntaxHighlighter language="tsx" style={materialDark} wrapLines wrapLongLines>
                $ npm install @para-ui/core --save
            </SyntaxHighlighter>
            <SyntaxHighlighter language="tsx" style={materialDark} wrapLines wrapLongLines>
                $ yarn add @para-ui/core
            </SyntaxHighlighter>
            <h2>支持</h2>
            <a href="https://hbq1cr9hnp.feishu.cn/sheets/shtcnjASSAYAOjVSxdP2m8sasQe?table=tblM26aEanwzbbkd&view=vewUIIwxDi"
               target='_blank'>问题反馈</a>
        </div>
    );
};

export default Home;
