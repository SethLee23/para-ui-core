import React, {FunctionComponent} from 'react';
import SelectorLocalAll from './demo/selectorLocalAll';
import SelectorLocalList from './demo/selectorLocalList';
import SelectorLocalListPagination from './demo/selectorLocalListPagination';
import SelectorLocal from './demo/selectorLocal';
import SelectorLocalPagination from './demo/selectorLocalPagination';
import SelectorReqAllData from './demo/selectorReqAllData';
import SelectorReqLazy from './demo/selectorReqLazy';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import apiData from './api';
import './index.scss';

const a = () => {
    return (
        <>
            {/* 本地全量数据平铺不分页 */}
            <SelectorLocalList />
            {/* 本地全量数据平铺分页 */}
            <SelectorLocalListPagination />
            {/* 本地全量数据不分页 */}
            <SelectorLocal />
            {/* 本地全量数据分页 */}
            <SelectorLocalPagination />
            {/* 本地全量数据 */}
            <SelectorLocalAll />

        </>
    )
}

const ParaSelector: FunctionComponent = () => {

    return (
        <div className={'paraui-selector-demo paraui-form'}>
            <Title name={'选择器'}>代码演示</Title>
            {/* 接口全量数据 */}
            <SelectorReqAllData />
            {/* 远程数据懒加载不分页 */}
            <SelectorReqLazy />
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelector;
