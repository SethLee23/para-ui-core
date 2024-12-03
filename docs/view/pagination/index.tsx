import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Pagination from 'src/Pagination';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicPagination, complexPagination, customerPagination} from './codeString';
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
                components={{Pagination}}
                code={basicPagination}
                title={'极简'}
                description={'简单模式的分页。'}
            >
                <Pagination
                    total={100000}
                    page={2}
                    changePage={changePage}
                    changeRowsPerPage={changeRowsPerPage}
                />
            </CodeBox>
            <CodeBox
                code={complexPagination}
                title={'多功能'}
                components={{Pagination}}
                description={'多功能分页,可通过设置autoType属性来控制是否自动切换模式。'}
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
            <CodeBox
                code={customerPagination}
                components={{Pagination}}
                title={'自定义'}
                description={
                    <div>
                        <p>1. 可以通过 type 来修改分页布局</p>
                        <p>2. 可以通过 flippingArrow 来控制是否显示分页的切换箭头， 不传全显示</p>
                    </div>
                }
            >
                <Pagination
                    type={['sizes', 'pageRow', 'pager', 'jumper']}
                    flippingArrow={['prev', 'next']}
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
