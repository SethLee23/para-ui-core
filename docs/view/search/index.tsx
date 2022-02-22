import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Search from 'src/Search';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSearch} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSearch: FunctionComponent = () => {

    return (
        <div className={'paraui-search-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicSearch}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <Search
                    btnType="inside"
                    showBtn={false}
                    rightIcon={<div>林浩东</div>}
                    onClickRightIcon={(val: any) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSearch;
