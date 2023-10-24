import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Help from 'src/Help';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp, helpNotArrow, helpPlacement, anchorHelp} from './codeString';
import apiData from './api';
import FeiShu from "@para-ui/icons/FeiShu";
import './index.scss';

//help
const ParaHelp: FunctionComponent = () => {

    return (
        <div className={'paraui-help-demo'}>
            <Title name={'帮助提示'}>代码演示</Title>
            <CodeBox components={{Help,FeiShu}} code={basicHelp} title={'基本'} description={'最简单的用法。'}>
                <Help title={'帮助提示'}/>
            </CodeBox>
            {/* <CodeBox code={helpNotArrow} title={'不显示箭头'} description={'不显示提示箭头。'}>
                <Help title={'帮助提示'} arrow={false} placement={'top'}/>
            </CodeBox> */}
            <CodeBox components={{Help,FeiShu}} code={helpPlacement} title={'提示位置'} description={'可设置提示内容位置。'}>
                <Help title={'帮助提示'} placement={'right'}/>
            </CodeBox>
            <CodeBox components={{Help,FeiShu}} code={anchorHelp} title={'自定义锚点'} description={'触发对象支持但不限于图标、文字等，且图标支持自定义。'}>
                <Help title={'帮助提示'} placement={'right'}>
                    <FeiShu/>
                </Help>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaHelp;
