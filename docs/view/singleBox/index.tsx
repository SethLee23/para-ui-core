import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSingleBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSingleBox: FunctionComponent = () => {
    const [val, setVal] = useState<any>([])
    const change = (str: any) => {
        console.log(str)
        setVal(str)
    }
    return (
        <div className={'paraui-single-box-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicSingleBox}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <div>
                    <SingleBox
                        value={val}
                        onChange={change}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSingleBox;
