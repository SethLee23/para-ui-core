import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Title from 'src/Title';
import APITable from '../../components/apiTable';
import NavTitle from '../../components/title';
import {
    btnType,
} from './codeString';
import './index.scss';
import Copy from "@para-ui/icons/Copy";

//标题
const ParaTitle: FunctionComponent = () => {
    const [loading, setLoading] = React.useState(false);

    return (
        <div className={'paraui-title-demo'}>
            <NavTitle name={'标题'}>代码演示</NavTitle>
            <CodeBox code={btnType} title={'基本用法'} description={'基本用法'}>
                <Title title={'标题文本'} link={{
                    href: 'http://baidu.com',
                    children: '点击跳转',
                }}/>
            </CodeBox>

            {/*<APITable data={apiData}/>*/}
            {/*<APITable data={splitApiData} showApi={false} subTitle={'分体式按钮'}/>*/}
        </div>
    );
};

export default ParaTitle;
