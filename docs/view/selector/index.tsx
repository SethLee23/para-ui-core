import React, {FunctionComponent} from 'react';
import SelectorLocalAll from './demo/selectorLocalAll';
import SelectorLocalList from './demo/selectorLocalList';
import SelectorLocalListPagination from './demo/selectorLocalListPagination';
import SelectorLocal from './demo/selectorLocal';
import SelectorLocalPagination from './demo/selectorLocalPagination';
import SelectorReqAllData from './demo/selectorReqAllData';
import SelectorReqLazy from './demo/selectorReqLazy';
import SelectorReqLazyPagination from './demo/selectorReqLazyPagination';
import SelectorReqAll from './demo/selectorReqAll';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import apiData from './api';
import './index.scss';

const ParaSelector: FunctionComponent = () => {

    return (
        <div className={'paraui-selector-demo paraui-form'}>
            <Title name={'选择器'}>代码演示</Title>

            {/* 远程数据懒加载分页 */}
            <SelectorReqLazyPagination />
            {/* 远程数据集合 */}
            <SelectorReqAll />
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelector;
