import React, {FC, useState, useContext, useRef, useEffect, useCallback} from 'react';
import ReactDOM from 'react-dom';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import CodeExpand from '@para-ui/icons/Code';
import CodeCollapse from '@para-ui/icons/CodeSlash';
import Copy from '@para-ui/icons/Copy';
import Button from 'src/Button';
import Collapse from 'src/CollapseBox';
import Global from '../../context/global';
import { withSandbox } from '../codeEditor/utils/sandbox';
import { compileWithSucrase, renderWithDependency } from '../codeEditor/utils';
import Editor, { loader } from '@monaco-editor/react';
import { debounce } from 'src/ComboSelect/utils';
import EditFile from '@para-ui/icons/EditFile';
import * as ParUI from 'src/index';
import * as monaco from 'monaco-editor';
import MergedModules from '../index'

import dayjs from "dayjs";

import './index.scss';
const IconButton = Button.IconButton;

loader.config({ monaco });

//code box props
interface CodeBoxProps {
    /**
     * 代码字符串
     */
    code: string;
    /**
     * 组件demo
     */
    children?: React.ReactNode;
    /**
     * 标题
     */
    title: string;
    /**
     * 描述
     */
    description: React.ReactNode;
    /**
     * components
     */
    components?: any;
}

const systemJsDefine = window.define;
window.define = null;

const COMMON_COMP = {
    ...MergedModules,

}

const BOX_COMMON_DEPENDENCY = {
    ...window,
    ...ParUI,
    useState,
    useEffect,
    useContext,
    useRef,
    useCallback,
    console,
    Array,
    Date,
    String,
    Boolean,
    Number,
    Object,
    Map,
    Set,
    WeakMap,
    WeakSet,
    Promise,
    Symbol,
    Math,
    Error,
    Document,
    dayjs,
    React
};




//code box
const CodeBox: FC<CodeBoxProps> = props => {
    const { code, title, description, components} = props;
    const { Message } = useContext(Global);
    const [expandCode, setExpandCode] = useState<boolean>(false);
    const [editCode, setEditCode] = useState<boolean>(false);
    const [renderCode, setRenderCode] = React.useState(code); //初始化移除import语句

    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // 匹配所有导出常量的值
        try {
            if (ref.current && code) {
                const el = ref.current;
                const sandbox = withSandbox({...BOX_COMMON_DEPENDENCY, ...(components||{}), ...COMMON_COMP, React, ReactDOM});
                const Template = () => {
                    return `
                <>{
                  (() => {
                       const Test = () => {
                        ${renderCode.replace(/import\s.+from\s['"](.+)['"];/g, '').trim()}
                       }
                       return <Test />
                   })()
               }</>`;
                };
                const compiledCode = compileWithSucrase(Template());
                const Component = renderWithDependency(compiledCode!, sandbox) as JSX.Element;
                ReactDOM.render(Component, el);
            }
        } catch (error) {
            console.log('transform error', error);
        }
    }, [renderCode]);

    const handleCodeChange = debounce((value?: string) => {
        setRenderCode(value!);
    }, 300);

    //代码展开和收缩
    const handleCodeExpand = () => {
        setExpandCode(!expandCode);
    };

    //编辑代码展开和搜索
    const handleCodeEdit = () => {
        setEditCode(!editCode);
    };
    //复制代码
    const handleCodeCopy = () => {
        Message.success('复制成功');
    };

    return (
        <section className="code-box">
            {/*demo*/}
            <section
                className="code-box-demo"
                ref={ref}
            ></section>
            {/*组件标题和行为*/}
            <section className="code-box-meta">
                <div
                    className="code-box-title"
                    id={title}
                >
                    {title}
                </div>
                <div className="code-box-desc">{description}</div>
                <div className="code-box-actions">
                    <CopyToClipboard
                        text={code}
                        onCopy={handleCodeCopy}
                    >
                        <IconButton
                            toolTipTitle={'复制代码'}
                            variant={'text'}
                            TooltipProps={{ placement: 'top' }}
                        >
                            <Copy />
                        </IconButton>
                    </CopyToClipboard>
                    <IconButton
                        variant={'text'}
                        TooltipProps={{ placement: 'top' }}
                        toolTipTitle={expandCode ? '收起代码' : '显示代码'}
                        onClick={handleCodeExpand}
                    >
                        {expandCode ? (
                            <CodeCollapse style={{ fontSize: '18px' }} />
                        ) : (
                            <CodeExpand style={{ fontSize: '18px' }} />
                        )}
                    </IconButton>
                    <IconButton
                        variant={'text'}
                        TooltipProps={{ placement: 'top' }}
                        toolTipTitle={editCode ? '隐藏编辑' : '动态编辑'}
                        onClick={handleCodeEdit}
                    >
                        <EditFile style={{ fontSize: '18px' }} />
                    </IconButton>
                </div>
            </section>
            {/*代码高亮*/}
            <section className="highlight-wrapper">
                <Collapse in={expandCode}>
                    <SyntaxHighlighter
                        language="tsx"
                        style={materialDark}
                        wrapLines
                        wrapLongLines
                    >
                        {code.replace(/^\s+|\s+$/g, '')}
                    </SyntaxHighlighter>
                </Collapse>
            </section>
            <section className="edit-wrapper">
                <Collapse in={editCode}>
                    <div className={`live-editor`}>
                        <Editor
                            height="500px"
                            theme="vs-dark"
                            defaultLanguage="javascript"
                            defaultValue={code}
                            onChange={value => handleCodeChange(value)}
                        />
                    </div>
                </Collapse>
            </section>
        </section>
    );
};

export default CodeBox;
