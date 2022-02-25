import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Pagination from 'src/Pagination';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicPagination} from './codeString';
import apiData from './api';
import './index.scss';

const ParaPagination: FunctionComponent = () => {
    const changePage = (num: number | undefined) => {
        console.log(num);
    }
    const skipFunc = (num: number | undefined) => {
        console.log(num)
    }
    const changeRowsPerPage = (num: number | undefined) => {
        console.log(num)
    }
    return (
        <div className={'paraui-pagination-demo'}>
            <Title name={'分页'}>代码演示</Title>
            <CodeBox
                code={basicPagination}
                title={'极简'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <Pagination
                    total={100000}
                    page={2}
                    changePage={changePage}
                    skipFunc={skipFunc}
                    changeRowsPerPage={changeRowsPerPage}
                />
            </CodeBox>
            <CodeBox
                code={basicPagination}
                title={'多功能'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <Pagination
                    type="complex"
                    total={100000}
                    page={3}
                    changePage={changePage}
                    skipFunc={skipFunc}
                    changeRowsPerPage={changeRowsPerPage}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaPagination;
