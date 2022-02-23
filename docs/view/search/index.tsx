import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Search from 'src/Search';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSearch} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSearch: FunctionComponent = () => {

    const [val, setVal] = useState<string>('')
    const change = (str: any) => {
        console.log(str)
        setVal(str)
    }

    return (
        <div className={'paraui-search-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicSearch}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <Search
                    value={val}
                    onChange={change}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSearch;
