import React, {FunctionComponent} from 'react';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import IconPasswordRules from './demo/iconPasswordRules';
import OrderPasswordRules from './demo/orderPasswordRules';
import AllPasswordRules from './demo/allPasswordRules';
import apiData, {apiConfigData, apiConfigItemData} from './api';
import './index.scss';

const ParaPasswordRules: FunctionComponent = () => {

    return (
        <div className={'paraui-password-rules-demo'}>
            <Title name={'密码规则'}>代码演示</Title>
            <IconPasswordRules />
            <OrderPasswordRules />
            <AllPasswordRules />
            <APITable data={apiData} />
            <APITable data={apiConfigData} subTitle={'PasswordRulesConfigProps'} showApi={false} />
            <APITable data={apiConfigItemData} subTitle={'PasswordRulesConfigItemProps'} showApi={false} />
        </div>
    );
};

export default ParaPasswordRules;
