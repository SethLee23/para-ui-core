import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import ComboSelect from 'src/ComboSelect';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp} from './codeString';
import apiData from './api';
import './index.scss';

//comboSelect
const ParaComboSelect: FunctionComponent = () => {

    return (
        <div className={'paraui-comboSelect-demo'}>
            <Title name={'组合选择器'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'基本用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaComboSelect;
