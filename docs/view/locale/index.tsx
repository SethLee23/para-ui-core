import React, {FunctionComponent, useState, useRef, useContext, useEffect} from "react";
import {Prism as SyntaxHighlighter} from "react-syntax-highlighter";
import {materialDark} from "react-syntax-highlighter/dist/esm/styles/prism";
import Table from "src/Table";
import {HeadDataProps} from "src/Table/interface";
import './index.scss';

//国际化
const Locale: FunctionComponent = () => {

    const dataSource = [
        {
            key: '1',
            lang: '简体中文',
            name: 'zh-CN',
        },
        {
            key: '2',
            lang: '英语（美式）',
            name: 'en-US',
        }
    ]

    const headData: HeadDataProps[] = [
        {
            name: 'lang',
            label: '语言',
            selected: true,
        },
        {
            name: 'name',
            label: '文件名',
            selected: true,
        },
    ];

    const codeStr = (
        `import ParaUIProvider from "@para-ui/core/ParauiProvider";
// 引入中文语言包
import 'dayjs/locale/zh-cn';

const [lang, setLang] = React.useState('zh');

return (
  <ParaUIProvider 
      language={lang} 
      locale={{
        zh: {
            Table: {
                empty: '清空',
                determine: '确定',
                restoreDefault: '恢复默认',
                serial: '序号',
                loadMore: '加载更多',
                refresh: '刷新',
                selectNum: '已选{num}项',
            },
        }
  }}>
    <App />
  </ParaUIProvider>
);`
    )

    const codeStr2 = (
        `import ParaUIProvider from "@para-ui/core/ParauiProvider";
import CalendarLocale from 'rc-picker/lib/locale/ja_JP';
import 'dayjs/locale/ja';

const [lang, setLang] = React.useState('ja');

return (
  <ParaUIProvider 
      language={lang} 
      locale={{
        ja: {
            DatePicker: {
                lang: {
                    ...CalendarLocale,
                },
                timeLang: {
                    placeholder: '请选择时间',
                    rangePlaceholder: ['开始时间', '结束时间'],
                },
            },
        },
  }}>
    <App />
  </ParaUIProvider>
);`
    )

    return (
        <div className={"paraui-locale-list"}>
            <h1>国际化</h1>
            <p className={'mg-tb20'}>@para-ui/core 目前的默认文案是中文，如果需要使用其他语言，可以参考下面的方案。</p>
            <h2 className={'mg-tb20 mg-tp40'}><span className={''}>ConfigProvider</span></h2>

            <p className={'mg-tb10'}> @para-ui/core 提供了一个 React 组件 ConfigProvider 用于全局配置国际化文案。</p>
            <p className={'mg-tb10'}>注意：时间/日期选择器默认英文，需要在项目中引入中文语言包</p>
            <SyntaxHighlighter className={'mg-tb20'} language="tsx" style={materialDark} wrapLines wrapLongLines>
                {codeStr}
            </SyntaxHighlighter>

            <p className={'mg-tb20'}>注意：zh-CN 是文件名，以下表格也遵循同样的规则。</p>
            <p>目前支持以下语言：</p>

            <Table
                className={'mg-tb20'}
                style={{width: 300}}
                data={dataSource}
                headData={headData}
                pagination={false}
            />

            <p className={'mg-tb20'}>语言包key请查看：
                {/*<a href={'http://code.paraview.cn/Frontend/common/para-ui-core/-/tree/v3.x/src/locale'} target={'_blank'}>gitlab 仓库</a>*/}
                {/*<span className={'mg-lr4'}>或</span>*/}
                <a href={'https://www.npmjs.com/package/@para-ui/core?activeTab=code'} target={'_blank'}>npm 包</a></p>

            <h2 className={'mg-tp40 '}>为DatePicker和TimePicker添加国际化</h2>
            <SyntaxHighlighter className={'mg-tb20'} language="tsx" style={materialDark} wrapLines wrapLongLines>
                {codeStr2}
            </SyntaxHighlighter>

        </div>
    );
};

export default Locale;
