import React, {FC, useState, useContext} from 'react';
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter';
import {CopyToClipboard} from 'react-copy-to-clipboard';
import {materialDark, materialLight} from 'react-syntax-highlighter/dist/esm/styles/prism';
import Collapse from '@material-ui/core/Collapse';
import CodeExpand from "@para-ui/icons/Code";
import CodeCollapse from "@para-ui/icons/CodeSlash";
import Copy from "@para-ui/icons/Copy";
import Button from 'src/Button';
import Global from "../../context/global";
import './index.scss';

const IconButton = Button.IconButton;

//code box props
interface CodeBoxProps {
    /**
     * 代码字符串
     */
    code: string;
    /**
     * 组件demo
     */
    children: React.ReactNode;
    /**
     * 标题
     */
    title: React.ReactNode;
    /**
     * 描述
     */
    description: React.ReactNode;
}

//code box
const CodeBox: FC<CodeBoxProps> = (props) => {
    const {code, children, title, description} = props;
    const {Message} = useContext(Global);
    const [expandCode, setExpandCode] = useState<boolean>(false);

    //代码展开和收缩
    const handleCodeExpand = () => {
        setExpandCode(!expandCode);
    };
    //复制代码
    const handleCodeCopy = () => {
        Message.success('复制成功');
    };

    return (
        <section className='code-box'>
            {/*demo*/}
            <section className='code-box-demo'>
                {children}
            </section>
            {/*组件标题和行为*/}
            <section className='code-box-meta'>
                <div className='code-box-title'>
                    {title}
                </div>
                <div className='code-box-desc'>
                    {description}
                </div>
                <div className='code-box-actions'>
                    <CopyToClipboard text={code} onCopy={handleCodeCopy}>
                        <IconButton toolTipTitle={'复制代码'} variant={'text'} TooltipProps={{placement: 'top'}}>
                            <Copy/>
                        </IconButton>
                    </CopyToClipboard>
                    <IconButton variant={'text'} TooltipProps={{placement: 'top'}}
                                toolTipTitle={expandCode ? '收起代码' : '显示代码'} onClick={handleCodeExpand}>
                        {expandCode ? <CodeCollapse style={{fontSize: '18px'}}/> :
                            <CodeExpand style={{fontSize: '18px'}}/>}
                    </IconButton>
                </div>
            </section>
            {/*代码高亮*/}
            <section className='highlight-wrapper'>
                <Collapse in={expandCode}>
                    <SyntaxHighlighter language="tsx" style={materialDark} wrapLines wrapLongLines>
                        {code.replace(/^\s+|\s+$/g, '')}
                    </SyntaxHighlighter>
                </Collapse>
            </section>
        </section>
    );
};

export default CodeBox;
